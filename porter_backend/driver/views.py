from rest_framework import generics, permissions
from .models import Driver
from .serializers import DriverSerializer

# Create Driver (for signup or form submission)
class DriverCreateView(generics.CreateAPIView):
    queryset = Driver.objects.all()
    serializer_class = DriverSerializer
    permission_classes = [permissions.AllowAny]

# List all Drivers (admin view)
class DriverListView(generics.ListAPIView):
    queryset = Driver.objects.all().order_by('-id')
    serializer_class = DriverSerializer
    permission_classes = [permissions.IsAdminUser]

class DriverDeleteView(generics.DestroyAPIView):
    queryset = Driver.objects.all()
    serializer_class = DriverSerializer
    permission_classes = [permissions.IsAdminUser]