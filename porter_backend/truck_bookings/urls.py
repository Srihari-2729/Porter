from django.urls import path
from .views import (
    TruckBookingCreateView,
    AdminTruckBookingView,
    AdminTruckBookingDetailView
)

urlpatterns = [
    # User endpoints
    path('bookings/', TruckBookingCreateView.as_view(), name='truck-bookings'),

    # Admin endpoints
    path('admin/bookings/', AdminTruckBookingView.as_view(), name='admin-truck-bookings'),
    path('admin/bookings/<int:pk>/', AdminTruckBookingDetailView.as_view(), name='admin-truck-booking-detail'),
]
