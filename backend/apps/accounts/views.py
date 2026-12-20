
import os

from django.contrib.auth import get_user_model
from django.db import transaction
from django.utils.text import slugify

from google.auth.transport import requests as google_requests
from google.oauth2 import id_token

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from rest_framework import status

from rest_framework_simplejwt.tokens import RefreshToken

from .models import UserProfile

User = get_user_model()


class GoogleLoginView(APIView):
    authentication_classes = []
    permission_classes = [AllowAny]

    def post(self, request):
        credential = request.data.get("credential")

        client_id = os.getenv("GOOGLE_CLIENT_ID")

        # Check Google Client ID configuration
        if not client_id:
            print("GOOGLE LOGIN ERROR: Client ID is missing")

            return Response(
                {"detail": "Google Client ID is not configured on the server."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        client_id = client_id.strip()

        # Safe debugging information
        print("GOOGLE CLIENT ID EXISTS:", bool(client_id))
        print("GOOGLE CLIENT ID LENGTH:", len(client_id))
        print(
            "GOOGLE CLIENT ID ENDS CORRECTLY:",
            client_id.endswith(".apps.googleusercontent.com")
        )

        if not client_id.endswith(".apps.googleusercontent.com"):
            print("GOOGLE LOGIN ERROR: Invalid Client ID format")

            return Response(
                {"detail": "Invalid Google Client ID configuration."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        if not credential:
            return Response(
                {"detail": "Google credential is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            # Verify Google ID token
            google_user = id_token.verify_oauth2_token(
                credential,
                google_requests.Request(),
                audience=client_id,
            )

            email = google_user.get("email")
            email_verified = google_user.get("email_verified", False)

            if not email or not email_verified:
                return Response(
                    {"detail": "Google email is not verified."},
                    status=status.HTTP_401_UNAUTHORIZED,
                )

            first_name = google_user.get("given_name", "")
            last_name = google_user.get("family_name", "")

            # Create or retrieve user
            with transaction.atomic():

                user = User.objects.filter(
                    email__iexact=email
                ).first()

                if user is None:
                    base_username = slugify(
                        email.split("@")[0]
                    )[:120] or "smartbiz-user"

                    username = base_username
                    counter = 1

                    while User.objects.filter(
                        username=username
                    ).exists():
                        username = f"{base_username}-{counter}"
                        counter += 1

                    user = User.objects.create_user(
                        username=username,
                        email=email,
                        first_name=first_name,
                        last_name=last_name,
                    )

                    user.set_unusable_password()
                    user.save()

                if not user.is_active:
                    return Response(
                        {"detail": "This account is inactive."},
                        status=status.HTTP_403_FORBIDDEN,
                    )

                UserProfile.objects.get_or_create(
                    user=user,
                    defaults={"role": "owner"},
                )

                # Generate JWT tokens
                refresh = RefreshToken.for_user(user)

            print("GOOGLE LOGIN SUCCESS:", email)

            return Response(
                {
                    "access": str(refresh.access_token),
                    "refresh": str(refresh),
                    "user": {
                        "id": user.id,
                        "username": user.username,
                        "email": user.email,
                        "first_name": user.first_name,
                        "last_name": user.last_name,
                    },
                },
                status=status.HTTP_200_OK,
            )

        except ValueError as error:
            # Google token verification errors
            print("GOOGLE TOKEN VERIFICATION ERROR:", str(error))

            return Response(
                {
                    "detail": "Invalid or expired Google login. Please try again."
                },
                status=status.HTTP_401_UNAUTHORIZED,
            )

        except Exception as error:
            # Other backend errors
            print("GOOGLE LOGIN ERROR:", str(error))

            return Response(
                {
                    "detail": "Google login failed. Please try again."
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )
