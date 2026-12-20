
from django.contrib import admin
from django.urls import path, include
from django.http import JsonResponse

from rest_framework_simplejwt.views import TokenRefreshView
from apps.accounts.views import GoogleLoginView


def health_check(request):
    return JsonResponse({
        "status": "SmartBiz API is running"
    })


urlpatterns = [
    path("admin/", admin.site.urls),

    path("api/health/", health_check, name="health-check"),

    # Google OAuth login
    path(
        "api/auth/google/",
        GoogleLoginView.as_view(),
        name="google-login",
    ),

    # JWT refresh
    path(
        "api/auth/token/refresh/",
        TokenRefreshView.as_view(),
        name="token-refresh",
    ),

    # SmartBiz APIs
    path("api/", include("apps.products.urls")),
    path("api/", include("apps.sales.urls")),
    path(
        "api/ai-assistant/",
        include("apps.ai_assistant.urls"),
    ),
    path("api/", include("apps.inventory.urls")),
    path("api/", include("apps.purchases.urls")),

    path("api/reports/", include("apps.reports.urls")),

    path("api/", include("apps.notifications.urls")),
]
 