# driver/urls.py
from django.urls import path
from .views import DriverCreateView, DriverListView, DriverDeleteView

urlpatterns = [
    path('create/', DriverCreateView.as_view(), name='driver-create'),
    path('list/', DriverListView.as_view(), name='driver-list'),
    path('<int:pk>/', DriverDeleteView.as_view(), name='driver-delete'),
]
