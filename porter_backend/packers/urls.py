from django.urls import path
from .views import (
    PackersBookingCreateView,
    AdminPackersBookingView,
    AdminPackersBookingDetailView
)

urlpatterns = [
    # User endpoints
    path('bookings/', PackersBookingCreateView.as_view(), name='packers-bookings'),

    # Admin endpoints
    path('admin/bookings/', AdminPackersBookingView.as_view(), name='admin-packers-bookings'),
    path('admin/bookings/<int:pk>/', AdminPackersBookingDetailView.as_view(), name='admin-packers-booking-detail'),
]
