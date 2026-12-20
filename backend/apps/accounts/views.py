
import os
import traceback
import requests as http_requests

from django.contrib.auth import get_user_model
from django.db import transaction
from django.utils.text import slugify

from google.oauth2 import id_token
from google.auth.transport.requests import Request as GoogleRequest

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
        client_id = os.getenv("GOOGLE_CLIENT_ID", "").strip()

        if not client_id:
            return Response(
                {"detail": "Google Client ID is not configured."},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR
            )

        if not credential:
            return Response(
                {"detail": "Google credential is required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            # Create a separate HTTP session.
            # Disable environment proxy settings to avoid malformed proxy errors.
            session = http_requests.Session()
            session.trust_env = False

            google_request = GoogleRequest(session=session)

            # Verify Google ID token.
            google_user = id_token.verify_oauth2_token(
                credential,
                google_request,
                audience=client_id
            )

            # Validate Google token issuer.
            issuer = google_user.get("iss")

            if issuer not in [
                "accounts.google.com",
                "https://accounts.google.com"
            ]:
                return Response(
                    {"detail": "Invalid Google token issuer."},
                    status=status.HTTP_401_UNAUTHORIZED
                )

            email = google_user.get("email", "").lower().strip()
            email_verified = google_user.get("email_verified", False)

            if not email or not email_verified:
                return Response(
                    {"detail": "Google email is not verified."},
                    status=status.HTTP_401_UNAUTHORIZED
                )

            first_name = google_user.get("given_name", "")
            last_name = google_user.get("family_name", "")

            # Create or retrieve user.
            with transaction.atomic():

                user = User.objects.filter(
                    email__iexact=email
                ).first()

                if user is None:

                    base_username = slugify(email.split("@")[0]) or "user"
                    username = base_username
                    counter = 1

                    while User.objects.filter(username=username).exists():
                        username = f"{base_username}{counter}"
                        counter += 1

                    user = User.objects.create_user(
                        username=username,
                        email=email,
                        first_name=first_name,
                        last_name=last_name
                    )

                    user.set_unusable_password()
                    user.save()

                else:
                    updated = False

                    if not user.first_name and first_name:
                        user.first_name = first_name
                        updated = True

                    if not user.last_name and last_name:
                        user.last_name = last_name
                        updated = True

                    if updated:
                        user.save()

                # Create profile if it does not exist.
                UserProfile.objects.get_or_create(user=user)

            # Generate JWT tokens.
            refresh = RefreshToken.for_user(user)

            return Response(
                {
                    "detail": "Google login successful.",
                    "access": str(refresh.access_token),
                    "refresh": str(refresh),
                    "user": {
                        "id": user.id,
                        "username": user.username,
                        "email": user.email,
                        "first_name": user.first_name,
                        "last_name": user.last_name
                    }
                },
                status=status.HTTP_200_OK
            )

        except Exception as e:

            print("GOOGLE LOGIN ERROR:", repr(e))
            traceback.print_exc()

            return Response(
                {
                    "detail": "Invalid or expired Google login. Please try again."
                },
                status=status.HTTP_401_UNAUTHORIZED
            )
