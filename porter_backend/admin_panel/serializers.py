from rest_framework import serializers
from truck_bookings.models import TruckBooking
from bike_bookings.models import BikeBooking
from packers.models import PackersBooking
from intercity_bookings.models import IntercityBooking

class TruckBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = TruckBooking
        fields = '__all__'

class BikeBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeBooking
        fields = '__all__'

class PackersBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackersBooking
        fields = '__all__'

class IntercityBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = IntercityBooking
        fields = '__all__'
