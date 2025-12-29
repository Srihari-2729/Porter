from django.db import models
from django.conf import settings


class Order(models.Model):
    SERVICE_CHOICES = [
        ('bike', 'Bike'),
        ('truck', 'Truck'),
        ('packers', 'Packers'),
    ]

    user = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    serviceType = models.CharField(max_length=20, choices=SERVICE_CHOICES)
    pickup = models.CharField(max_length=100)
    drop = models.CharField(max_length=100)
    fare = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, default='Pending')
    date = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} - {self.serviceType} ({self.status})"
