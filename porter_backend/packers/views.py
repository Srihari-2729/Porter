from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import PackersBooking
from .serializers import PackersBookingSerializer
from orders.models import Order

# ---------- USER ENDPOINTS ----------

class PackersBookingCreateView(generics.ListCreateAPIView):
    queryset = PackersBooking.objects.all()
    serializer_class = PackersBookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Show only bookings of logged-in user
        return PackersBooking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        booking = serializer.save(user=self.request.user)

        # ✅ Then create a corresponding Order record
        Order.objects.create(
            user=self.request.user,
            serviceType='packers',
            pickup=booking.pickup,
            drop=booking.drop,
            fare=booking.price,
            status='Pending'
        )


# ---------- ADMIN ENDPOINTS ----------

class AdminPackersBookingView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        """Get all packers bookings"""
        bookings = PackersBooking.objects.all().order_by('-created_at')
        serializer = PackersBookingSerializer(bookings, many=True)
        return Response(serializer.data)

    def post(self, request):
        """Add a new packers booking"""
        serializer = PackersBookingSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdminPackersBookingDetailView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def delete(self, request, pk):
        """Delete a specific packers booking"""
        booking = get_object_or_404(PackersBooking, pk=pk)
        booking.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
