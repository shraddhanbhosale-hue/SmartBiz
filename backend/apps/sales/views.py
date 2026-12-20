
from rest_framework import viewsets
from rest_framework.permissions import AllowAny

from .models import Sale
from .serializers import SaleSerializer


class SaleViewSet(viewsets.ModelViewSet):
    queryset = Sale.objects.prefetch_related(
        "items__product"
    ).all().order_by("-id")

    serializer_class = SaleSerializer
    permission_classes = [AllowAny]

    http_method_names = [
        "get",
        "post",
        "head",
        "options",
    ]
