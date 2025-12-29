from rest_framework import serializers
from .models import IntercityBooking

class IntercityBookingSerializer(serializers.ModelSerializer):
    class Meta:
        model = IntercityBooking
        exclude = ['user']  # user will be set if authenticated
