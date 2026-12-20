
from decimal import Decimal

from django.db import transaction
from django.db.models import F

from rest_framework import serializers

from .models import Sale, SaleItem
from apps.products.models import Product
from apps.inventory.models import StockMovement
from apps.notifications.utils import create_stock_notification


class SaleItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    class Meta:
        model = SaleItem
        fields = [
            "id",
            "product",
            "product_name",
            "quantity",
            "selling_price",
        ]
        read_only_fields = ["id", "selling_price"]


class SaleSerializer(serializers.ModelSerializer):
    items = SaleItemSerializer(many=True)

    class Meta:
        model = Sale
        fields = [
            "id",
            "customer_name",
            "invoice_number",
            "sale_date",
            "payment_method",
            "total_amount",
            "items",
        ]
        read_only_fields = [
            "id",
            "sale_date",
            "total_amount",
        ]

    def validate_items(self, items):
        if not items:
            raise serializers.ValidationError(
                "At least one product is required."
            )

        product_ids = [item["product"].id for item in items]

        if len(product_ids) != len(set(product_ids)):
            raise serializers.ValidationError(
                "A product can appear only once in a sale."
            )

        for item in items:
            if item["quantity"] <= 0:
                raise serializers.ValidationError(
                    "Quantity must be greater than zero."
                )

        return items

    def create(self, validated_data):
        items_data = validated_data.pop("items")

        request = self.context.get("request")
        user = (
            request.user
            if request and request.user.is_authenticated
            else None
        )

        with transaction.atomic():
            sale = Sale.objects.create(
                total_amount=Decimal("0.00"),
                created_by=user,
                **validated_data
            )

            total = Decimal("0.00")

            for item in items_data:
                product = Product.objects.select_for_update().get(
                    id=item["product"].id
                )

                quantity = item["quantity"]
                old_stock = product.current_stock

                if old_stock < quantity:
                    raise serializers.ValidationError(
                        f"Not enough stock for {product.name}. "
                        f"Available stock: {old_stock}"
                    )

                new_stock = old_stock - quantity
                price = product.selling_price
                subtotal = price * quantity
                total += subtotal

                SaleItem.objects.create(
                    sale=sale,
                    product=product,
                    quantity=quantity,
                    selling_price=price,
                )

                Product.objects.filter(id=product.id).update(
                    current_stock=new_stock
                )

                StockMovement.objects.create(
                    product=product,
                    movement_type="OUT",
                    quantity=quantity,
                    notes=f"Sale invoice: {sale.invoice_number}",
                    created_by=user,
                )

                create_stock_notification(
                    user,
                    product,
                    old_stock,
                    new_stock
                )

            sale.total_amount = total
            sale.save(update_fields=["total_amount"])

            return sale

    def update(self, instance, validated_data):
        raise serializers.ValidationError(
            "Sales cannot be edited. Create a new sale instead."
        )
