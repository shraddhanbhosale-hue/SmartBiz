
from django.db import transaction
from django.db.models import F

from rest_framework import viewsets, filters
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework.decorators import action
from rest_framework.exceptions import ValidationError

from apps.products.models import Product
from apps.notifications.utils import create_stock_notification

from .models import StockMovement
from .serializers import StockMovementSerializer


class StockMovementViewSet(viewsets.ModelViewSet):
    serializer_class = StockMovementSerializer
    permission_classes = [IsAuthenticated]

    filter_backends = [
        filters.SearchFilter,
        filters.OrderingFilter
    ]

    search_fields = [
        "product__name",
        "product__sku",
        "notes"
    ]

    ordering_fields = ["created_at", "quantity"]
    ordering = ["-created_at"]

    def get_queryset(self):
        return StockMovement.objects.select_related(
            "product", "created_by"
        ).all()

    @transaction.atomic
    def perform_create(self, serializer):
        product_id = self.request.data.get("product")

        try:
            product = Product.objects.select_for_update().get(
                id=product_id
            )
        except (Product.DoesNotExist, ValueError, TypeError):
            raise ValidationError({
                "product": "Invalid product."
            })

        movement_type = serializer.validated_data["movement_type"]
        quantity = serializer.validated_data["quantity"]

        old_stock = product.current_stock

        if movement_type == "IN":
            new_stock = old_stock + quantity

        elif movement_type == "OUT":
            if old_stock < quantity:
                raise ValidationError({
                    "quantity": "Insufficient stock."
                })

            new_stock = old_stock - quantity

        elif movement_type == "ADJUSTMENT":
            raise ValidationError({
                "movement_type": "Use the stock adjustment endpoint."
            })

        else:
            raise ValidationError({
                "movement_type": "Invalid movement type."
            })

        Product.objects.filter(id=product.id).update(
            current_stock=new_stock
        )

        create_stock_notification(
            self.request.user,
            product,
            old_stock,
            new_stock
        )

        serializer.save(created_by=self.request.user)

    @action(detail=False, methods=["get"])
    def summary(self, request):
        products = Product.objects.all()

        return Response({
            "total_products": products.count(),
            "total_stock": sum(
                products.values_list("current_stock", flat=True)
            ),
            "low_stock": products.filter(
                current_stock__gt=0,
                current_stock__lte=F("minimum_stock")
            ).count(),
            "out_of_stock": products.filter(
                current_stock=0
            ).count()
        })

    @action(detail=False, methods=["get"])
    def products(self, request):
        products = Product.objects.all().order_by("name")

        search = request.query_params.get("search")

        if search:
            from django.db.models import Q
            products = products.filter(
                Q(name__icontains=search) |
                Q(sku__icontains=search)
            )

        data = []

        for product in products:
            if product.current_stock == 0:
                stock_status = "Out of Stock"
            elif product.current_stock <= product.minimum_stock:
                stock_status = "Low Stock"
            else:
                stock_status = "In Stock"

            data.append({
                "id": product.id,
                "name": product.name,
                "sku": product.sku,
                "current_stock": product.current_stock,
                "minimum_stock": product.minimum_stock,
                "status": stock_status
            })

        return Response(data)
