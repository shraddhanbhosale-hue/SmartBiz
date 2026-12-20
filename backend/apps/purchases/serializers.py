
from decimal import Decimal

from django.db import transaction
from django.db.models import F

from rest_framework import serializers
from rest_framework.exceptions import ValidationError

from .models import Purchase, PurchaseItem
from apps.products.models import Product
from apps.inventory.models import StockMovement
from apps.notifications.utils import create_stock_notification


class PurchaseItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(
        source="product.name",
        read_only=True
    )

    class Meta:
        model = PurchaseItem
        fields = [
            "id",
            "product",
            "product_name",
            "quantity",
            "purchase_price"
        ]

    def validate_quantity(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Quantity must be greater than zero."
            )
        return value

    def validate_purchase_price(self, value):
        if value <= 0:
            raise serializers.ValidationError(
                "Purchase price must be greater than zero."
            )
        return value


class PurchaseSerializer(serializers.ModelSerializer):
    items = PurchaseItemSerializer(many=True)

    class Meta:
        model = Purchase
        fields = [
            "id",
            "supplier_name",
            "invoice_number",
            "purchase_date",
            "total_amount",
            "notes",
            "created_by",
            "created_at",
            "items"
        ]

        read_only_fields = [
            "id",
            "total_amount",
            "created_by",
            "created_at"
        ]

    def validate_items(self, value):
        if not value:
            raise serializers.ValidationError(
                "At least one product is required."
            )
        return value

    def create(self, validated_data):
        items_data = validated_data.pop("items")
        request = self.context.get("request")

        user = (
            request.user
            if request and request.user.is_authenticated
            else None
        )

        with transaction.atomic():
            purchase = Purchase.objects.create(
                **validated_data,
                created_by=user
            )

            total = Decimal("0.00")

            for item_data in items_data:
                product_id = item_data["product"].id

                try:
                    product = Product.objects.select_for_update().get(
                        id=product_id,
                        is_active=True
                    )
                except Product.DoesNotExist:
                    raise ValidationError({
                        "items": (
                            "Selected product does not exist or is inactive."
                        )
                    })

                quantity = item_data["quantity"]
                price = item_data["purchase_price"]
                old_stock = product.current_stock
                new_stock = old_stock + quantity

                PurchaseItem.objects.create(
                    purchase=purchase,
                    product=product,
                    quantity=quantity,
                    purchase_price=price
                )

                total += Decimal(quantity) * price

                Product.objects.filter(id=product.id).update(
                    current_stock=new_stock
                )

                StockMovement.objects.create(
                    product=product,
                    movement_type="IN",
                    quantity=quantity,
                    notes=f"Purchase invoice: {purchase.invoice_number}",
                    created_by=user
                )

                create_stock_notification(
                    user,
                    product,
                    old_stock,
                    new_stock
                )

            purchase.total_amount = total
            purchase.save(update_fields=["total_amount"])

        return purchase
