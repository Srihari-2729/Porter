from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import OrderViewSet, UserOrdersView

router = DefaultRouter()
router.register(r'orders', OrderViewSet, basename='orders')

urlpatterns = [
    path('', include(router.urls)),
    path('my-orders/', UserOrdersView.as_view(), name='user-orders'),
]
