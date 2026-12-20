
from datetime import timedelta
from decimal import Decimal

from django.db.models import Sum, F, ExpressionWrapper, DecimalField
from django.db.models.functions import TruncDate, TruncMonth
from django.utils import timezone

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from apps.products.models import Product
from apps.sales.models import Sale, SaleItem
from apps.purchases.models import Purchase


class ReportsSummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        today = timezone.localdate()
        month_start = today.replace(day=1)

        # 1. Total Sales and Purchases
        total_sales = Sale.objects.aggregate(
            total=Sum("total_amount")
        )["total"] or Decimal("0.00")

        total_purchases = Purchase.objects.aggregate(
            total=Sum("total_amount")
        )["total"] or Decimal("0.00")

        # 2. Today's Sales
        today_sales = Sale.objects.filter(
            sale_date__date=today
        ).aggregate(
            total=Sum("total_amount")
        )["total"] or Decimal("0.00")

        # 3. Monthly Sales
        monthly_sales = Sale.objects.filter(
            sale_date__date__gte=month_start,
            sale_date__date__lte=today
        ).aggregate(
            total=Sum("total_amount")
        )["total"] or Decimal("0.00")

        # 4. Estimated Profit
        profit_expression = ExpressionWrapper(
            (
                F("selling_price") -
                F("product__purchase_price")
            ) * F("quantity"),
            output_field=DecimalField(
                max_digits=14,
                decimal_places=2
            )
        )

        estimated_profit = SaleItem.objects.aggregate(
            total=Sum(profit_expression)
        )["total"] or Decimal("0.00")

        # 5. Inventory Statistics
        products = Product.objects.filter(is_active=True)

        total_products = products.count()

        total_stock = products.aggregate(
            total=Sum("current_stock")
        )["total"] or 0

        low_stock_products = products.filter(
            current_stock__gt=0,
            current_stock__lte=F("minimum_stock")
        ).count()

        out_of_stock_products = products.filter(
            current_stock=0
        ).count()

        inventory_value = products.aggregate(
            total=Sum(
                ExpressionWrapper(
                    F("current_stock") * F("purchase_price"),
                    output_field=DecimalField(
                        max_digits=14,
                        decimal_places=2
                    )
                )
            )
        )["total"] or Decimal("0.00")

        # 6. Daily Sales - Last 7 Days
        # Includes dates with zero sales.

        seven_days_ago = today - timedelta(days=6)

        daily_data = (
            Sale.objects
            .filter(
                sale_date__date__gte=seven_days_ago,
                sale_date__date__lte=today
            )
            .annotate(day=TruncDate("sale_date"))
            .values("day")
            .annotate(total=Sum("total_amount"))
        )

        daily_totals = {
            item["day"]: float(item["total"])
            for item in daily_data
        }

        daily_sales = []

        for i in range(7):
            report_date = seven_days_ago + timedelta(days=i)

            daily_sales.append({
                "date": report_date.isoformat(),
                "total": daily_totals.get(report_date, 0)
            })

        # 7. Monthly Sales - Last 6 Months

        six_months_ago = (
            month_start - timedelta(days=150)
        ).replace(day=1)

        monthly_data = (
            Sale.objects
            .filter(sale_date__date__gte=six_months_ago)
            .annotate(month=TruncMonth("sale_date"))
            .values("month")
            .annotate(total=Sum("total_amount"))
            .order_by("month")
        )

        monthly_sales_data = [
            {
                "month": item["month"].strftime("%b %Y"),
                "total": float(item["total"])
            }
            for item in monthly_data
        ]

        # 8. Product Stock Report

        stock_report = []

        for product in products.order_by("name"):
            stock = product.current_stock
            minimum = product.minimum_stock

            if stock == 0:
                status = "Out of Stock"
            elif stock <= minimum:
                status = "Low Stock"
            else:
                status = "In Stock"

            stock_report.append({
                "id": product.id,
                "name": product.name,
                "sku": product.sku,
                "current_stock": stock,
                "minimum_stock": minimum,
                "purchase_price": float(product.purchase_price),
                "stock_value": float(
                    Decimal(stock) * product.purchase_price
                ),
                "status": status
            })

        # 9. Final API Response

        return Response({
            "summary": {
                "total_sales": float(total_sales),
                "total_purchases": float(total_purchases),
                "today_sales": float(today_sales),
                "monthly_sales": float(monthly_sales),
                "estimated_profit": float(estimated_profit),
                "total_products": total_products,
                "total_stock": total_stock,
                "low_stock": low_stock_products,
                "out_of_stock": out_of_stock_products,
                "inventory_value": float(inventory_value)
            },
            "daily_sales": daily_sales,
            "monthly_sales": monthly_sales_data,
            "stock_report": stock_report
        })
