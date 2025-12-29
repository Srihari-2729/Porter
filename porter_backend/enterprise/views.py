from rest_framework import generics, permissions
from .models import Enterprise
from .serializers import EnterpriseSerializer

# Create Enterprise (for user/visitor form submission)
class EnterpriseCreateView(generics.CreateAPIView):
    queryset = Enterprise.objects.all()
    serializer_class = EnterpriseSerializer
    permission_classes = [permissions.AllowAny]

# List all Enterprises (admin view)
class EnterpriseListView(generics.ListAPIView):
    queryset = Enterprise.objects.all().order_by('-id')
    serializer_class = EnterpriseSerializer
    permission_classes = [permissions.IsAuthenticated]  # admin should be logged in

class EnterpriseDeleteView(generics.DestroyAPIView):
    queryset = Enterprise.objects.all()
    serializer_class = EnterpriseSerializer
    permission_classes = [permissions.IsAdminUser]