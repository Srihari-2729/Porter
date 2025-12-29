from rest_framework import serializers
from .models import PackersBooking

class PackersBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = PackersBooking
        exclude = ['user']  # frontend does not send user
