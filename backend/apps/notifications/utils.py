
from .models import Notification


def create_stock_notification(user, product, old_stock, new_stock):
    if not user or not user.is_authenticated:
        return

    minimum_stock = product.minimum_stock

    # Product has become completely out of stock
    if old_stock > 0 and new_stock == 0:
        Notification.objects.create(
            user=user,
            title="Out of Stock",
            message=f"{product.name} is out of stock.",
            notification_type="OUT_OF_STOCK"
        )

    # Product has entered the low-stock range
    elif old_stock > minimum_stock and 0 < new_stock <= minimum_stock:
        Notification.objects.create(
            user=user,
            title="Low Stock Alert",
            message=(
                f"{product.name} has only {new_stock} units left. "
                f"Minimum stock level is {minimum_stock}."
            ),
            notification_type="LOW_STOCK"
        )
