from rest_framework import serializers
from .models import Contacto

class ContactoSerializer(serializers.ModelSerializer):
    class Meta: 
        model = Contacto
        fields = ['id', 'nombre', 'numero', 'correo', 'fecha_creacion']
        read_only_fields = ['id', 'fecha_creacion']