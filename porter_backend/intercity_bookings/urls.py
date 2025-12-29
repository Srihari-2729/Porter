from django.urls import path
from .views import (
    IntercityBookingCreateView,
    AdminIntercityBookingView,
    AdminIntercityBookingDetailView
)

urlpatterns = [
    # User endpoints
    path('intercity/bookings/', IntercityBookingCreateView.as_view(), name='intercity-bookings'),

    # Admin endpoints
    path('admin/intercity/bookings/', AdminIntercityBookingView.as_view(), name='admin-intercity-bookings'),
    path('admin/intercity/bookings/<int:pk>/', AdminIntercityBookingDetailView.as_view(), name='admin-intercity-booking-detail'),
]
