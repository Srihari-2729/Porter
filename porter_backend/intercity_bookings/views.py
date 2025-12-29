from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from django.shortcuts import get_object_or_404
from .models import IntercityBooking
from .serializers import IntercityBookingSerializer
from orders.models import Order


# ---------- USER ENDPOINTS ----------

class IntercityBookingCreateView(generics.ListCreateAPIView):
    queryset = IntercityBooking.objects.all()
    serializer_class = IntercityBookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Show only bookings made by logged-in user
        return IntercityBooking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        booking = serializer.save(user=self.request.user)

        # ✅ Create corresponding Order entry
        Order.objects.create(
            user=self.request.user,
            serviceType='intercity',  # consistent naming
            pickup=booking.pickup_pincode,
            drop=booking.drop_pincode,
            fare=0,  # you can update if price is calculated
            status='Pending'
        )


# ---------- ADMIN ENDPOINTS ----------

class AdminIntercityBookingView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        """Get all intercity bookings"""
        bookings = IntercityBooking.objects.all().order_by('-created_at')
        serializer = IntercityBookingSerializer(bookings, many=True)
        return Response(serializer.data)

    def post(self, request):
        """Add a new intercity booking"""
        serializer = IntercityBookingSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


class AdminIntercityBookingDetailView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def delete(self, request, pk):
        """Delete a specific intercity booking"""
        booking = get_object_or_404(IntercityBooking, pk=pk)
        booking.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)
