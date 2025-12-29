from django.conf import settings
from django.db import models

class PackersBooking(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
        null=True,        # allow null
        blank=True        # optional in forms/serializers
    )
    pickup = models.CharField(max_length=255)
    drop = models.CharField(max_length=255)
    phone = models.CharField(max_length=20)
    shifting_date = models.DateField()
    price = models.FloatField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.phone} - {self.pickup} to {self.drop} on {self.shifting_date}"
