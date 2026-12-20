
from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated

from .models import Purchase
from .serializers import PurchaseSerializer


class PurchaseViewSet(viewsets.ModelViewSet):
    serializer_class = PurchaseSerializer
    permission_classes = [IsAuthenticated]

    http_method_names = ["get", "post", "head", "options"]

    def get_queryset(self):
        return (
            Purchase.objects
            .select_related("created_by")
            .prefetch_related("items__product")
            .order_by("-purchase_date", "-id")
        )
