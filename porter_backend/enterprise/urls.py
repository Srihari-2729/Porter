# enterprise/urls.py
from django.urls import path
from .views import EnterpriseCreateView, EnterpriseListView, EnterpriseDeleteView

urlpatterns = [
    path('create/', EnterpriseCreateView.as_view(), name='enterprise-create'),
    path('list/', EnterpriseListView.as_view(), name='enterprise-list'),
     path('<int:pk>/', EnterpriseDeleteView.as_view(), name='enterprise-delete'),
]
