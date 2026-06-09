# views.py
from rest_framework import generics, permissions
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework import status
from .models import BikeBooking
from .serializers import BikeBookingSerializer
from django.shortcuts import get_object_or_404
from orders.models import Order

class BikeBookingCreateView(generics.ListCreateAPIView):
    queryset = BikeBooking.objects.all()
    serializer_class = BikeBookingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # User sees only their bookings
        return BikeBooking.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        booking=serializer.save(user=self.request.user)
        Order.objects.create(
            user=self.request.user,
            serviceType='bike',
            pickup=booking.pickup,
            drop=booking.drop,
            fare=booking.price,
            status='Pending'
        )


# -------------------- ADMIN CRUD --------------------

class AdminBikeBookingView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def get(self, request):
        """Get all bike bookings"""
        bookings = BikeBooking.objects.all().order_by('-created_at')
        serializer = BikeBookingSerializer(bookings, many=True)
        return Response(serializer.data)

    def post(self, request):
        """Add new bike booking"""
        serializer = BikeBookingSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save(user=request.user)  # admin can also add
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class AdminBikeBookingDetailView(APIView):
    permission_classes = [permissions.IsAdminUser]

    def delete(self, request, pk):
        booking = get_object_or_404(BikeBooking, pk=pk)
        booking.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

