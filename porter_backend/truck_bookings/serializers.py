from rest_framework import serializers
from .models import TruckBooking

class TruckBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = TruckBooking
        exclude = ['user']  # user will be set automatically
