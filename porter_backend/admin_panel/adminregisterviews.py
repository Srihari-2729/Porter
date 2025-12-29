from django.contrib.auth.models import User
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAdminUser  # ✅ Only admins
from rest_framework.authtoken.models import Token

from admin_panel.models import AdminProfile


class AdminRegisterView(APIView):
    permission_classes = [IsAdminUser]  # ✅ Only admin/superuser can access this

    def post(self, request):
        username = request.data.get('username')
        email = request.data.get('email')
        password = request.data.get('password')

        if not username or not password or not email:
            return Response(
                {"error": "Username, email, and password are required."},
                status=status.HTTP_400_BAD_REQUEST
            )

        if User.objects.filter(username=username).exists():
            return Response(
                {"error": "Username already exists."},
                status=status.HTTP_400_BAD_REQUEST
            )

        # ✅ Create admin user
        user = User.objects.create_user(username=username, email=email, password=password)
        user.is_staff = True  # make admin
        user.save()

        # ✅ Create admin profile
        AdminProfile.objects.create(user=user, role="Admin")

        token, created = Token.objects.get_or_create(user=user)

        return Response({
            "message": "Admin registered successfully!",
            "username": user.username,
            "email": user.email,
            "token": token.key
        }, status=status.HTTP_201_CREATED)
