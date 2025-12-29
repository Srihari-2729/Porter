from django.db import models

# Create your models here.
class Enterprise(models.Model):
    name = models.CharField(max_length=100)
    company_name = models.CharField(max_length=150)
    phone_number = models.CharField(max_length=15)
    email = models.EmailField()

    def __str__(self):
        return f"{self.name} - {self.company_name}"
