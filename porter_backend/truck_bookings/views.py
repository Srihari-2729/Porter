from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import TruckBooking
from .serializers import TruckBookingSerializer
from orders.models import Order

# ---------- USER ENDPOINTS ----------
class TruckBookingCreateView(generics.ListCreateAPIView):
    queryset = TruckBooking.objects.all()
    serializer_class = TruckBookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Each user sees only their own bookings
        return TruckBooking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):  # 👈 fixed indentation (removed 1 extra space)
        # Save the truck booking
        booking = serializer.save(user=self.request.user)

        # ✅ Also create a matching order record
        Order.objects.create(
            user=self.request.user,
            serviceType='truck',
            pickup=booking.pickup,
            drop=booking.drop,
            fare=booking.price,
            status='Pending'
        )


# ---------- ADMIN ENDPOINTS ----------
class AdminTruckBookingView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        """Get all truck bookings"""
        bookings = TruckBooking.objects.all().order_by('-created_at')
        serializer = TruckBookingSerializer(bookings, many=True)
        return Response(serializer.data)

    def post(self, request):
        """Add a new truck booking"""
        serializer = TruckBookingSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdminTruckBookingDetailView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def delete(self, request, pk):
        """Delete a specific truck booking"""
        booking = get_object_or_404(TruckBooking, pk=pk)
        booking.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
