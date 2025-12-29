from django.urls import path
from .views import BikeBookingCreateView, AdminBikeBookingView, AdminBikeBookingDetailView

urlpatterns = [
    # User endpoints
    path('bookings/', BikeBookingCreateView.as_view(), name='bike-bookings'),

    # Admin endpoints
    path('admin/bookings/', AdminBikeBookingView.as_view(), name='admin-bike-bookings'),
    path('admin/bookings/<int:pk>/', AdminBikeBookingDetailView.as_view(), name='admin-bike-booking-detail'),
]
