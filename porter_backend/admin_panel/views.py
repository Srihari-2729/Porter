from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAdminUser

# ✅ Import models from your apps
from bike_bookings.models import BikeBooking
from truck_bookings.models import TruckBooking
from packers.models import PackersBooking
from intercity_bookings.models import IntercityBooking

# ✅ Import serializers
from bike_bookings.serializers import BikeBookingSerializer
from truck_bookings.serializers import TruckBookingSerializer
from packers.serializers import PackersBookingSerializer
from intercity_bookings.serializers import IntercityBookingSerializer


class AdminDashboardView(APIView):
    permission_classes = [IsAdminUser]  # ✅ only staff/admin users can access

    def get(self, request):
        # Gather data from all bookings
        bike_bookings = BikeBookingSerializer(BikeBooking.objects.all(), many=True).data
        truck_bookings = TruckBookingSerializer(TruckBooking.objects.all(), many=True).data
        packers_bookings = PackersBookingSerializer(PackersBooking.objects.all(), many=True).data
        intercity_bookings = IntercityBookingSerializer(IntercityBooking.objects.all(), many=True).data

        return Response({
            "bike_bookings": bike_bookings,
            "truck_bookings": truck_bookings,
            "packers_bookings": packers_bookings,
            "intercity_bookings": intercity_bookings,
        })
