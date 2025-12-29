from django.db import models
from django.conf import settings

class AdminProfile(models.Model):
    user = models.ForeignKey(
        settings.AUTH_USER_MODEL,   # ✅ use this instead of User
        on_delete=models.CASCADE
    )
    role = models.CharField(max_length=100, default="Admin")
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.user.username} ({self.role})"
