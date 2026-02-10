from django.urls import path
from . import views

urlpatterns = [
    path('contactos/', views.contacto_list, name='contacto-list'),
    path('contactos/<int:pk>/', views.contacto_detail, name='contacto-detail'),
]