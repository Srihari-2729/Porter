from django.conf import settings
from django.db import models

class IntercityBooking(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.CASCADE,
    )
    pickup_pincode = models.CharField(max_length=10)
    drop_pincode = models.CharField(max_length=10)
    phone_number = models.CharField(max_length=15)
    description = models.CharField(max_length=50)  # individual or business
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        if self.user:
            return f"{self.user} | {self.pickup_pincode} -> {self.drop_pincode}"
        return f"Anonymous | {self.pickup_pincode} -> {self.drop_pincode}"
