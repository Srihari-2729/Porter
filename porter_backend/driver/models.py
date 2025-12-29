# driver/models.py
from django.db import models
from django.core.validators import RegexValidator

class Driver(models.Model):
    name = models.CharField(max_length=100)
    phone_number = models.CharField(max_length=15)
    city = models.CharField(max_length=50)
    vehicle = models.CharField(max_length=20)
    source = models.CharField(max_length=100, blank=True, null=True)
    aadhar_number = models.CharField(max_length=20, blank=True, null=True)
    rc_number = models.CharField(max_length=20, blank=True, null=True)
    license_number = models.CharField(max_length=20)


    def __str__(self):
        return f"{self.name} - {self.vehicle}"
