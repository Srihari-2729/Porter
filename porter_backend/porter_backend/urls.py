"""
URL configuration for porter_backend project.

The `urlpatterns` list routes URLs to views. For more information please see:
    https://docs.djangoproject.com/en/5.1/topics/http/urls/
Examples:
Function views
    1. Add an import:  from my_app import views
    2. Add a URL to urlpatterns:  path('', views.home, name='home')
Class-based views
    1. Add an import:  from other_app.views import Home
    2. Add a URL to urlpatterns:  path('', Home.as_view(), name='home')
Including another URLconf
    1. Import the include() function: from django.urls import include, path
    2. Add a URL to urlpatterns:  path('blog/', include('blog.urls'))
"""
from django.contrib import admin
from django.urls import path,include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/users/', include('users.urls')),
    path('api/enterprise/', include('enterprise.urls')),
    path('api/driver/', include('driver.urls')),
    path('api/truck-bookings/', include('truck_bookings.urls')),
    path('api/bike-bookings/', include('bike_bookings.urls')),
    path('api/packers/', include('packers.urls')),
    path('api/', include('intercity_bookings.urls')),
    path('api/admin-panel/', include('admin_panel.urls')), 
    path('api/admin-panel/', include('admin_panel.urls')),
    path('api/', include('orders.urls')),
]

