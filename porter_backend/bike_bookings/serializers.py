from rest_framework import serializers
from .models import BikeBooking

class BikeBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = BikeBooking
        fields = '__all__'  # user will be added automatically

