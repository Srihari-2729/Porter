from django.db import models
from django.conf import settings

class BikeBooking(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True, blank=True  # user must exist
    )
    pickup = models.CharField(max_length=255)
    drop = models.CharField(max_length=255)
    name = models.CharField(max_length=100)
    phone = models.CharField(max_length=20)
    description = models.CharField(max_length=255, blank=True)
    price = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user} | {self.pickup} -> {self.drop}"
