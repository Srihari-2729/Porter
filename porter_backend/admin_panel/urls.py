from django.urls import path
from .adminregisterviews import AdminRegisterView
from .views import AdminDashboardView

urlpatterns = [
    path('register/', AdminRegisterView.as_view(), name='admin-register'),
    path('dashboard/', AdminDashboardView.as_view(), name='admin-dashboard'),
]
