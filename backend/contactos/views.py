# from django.shortcuts import render

# # Create your views here.

from rest_framework import status
from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.db import connection
from .serializers import ContactoSerializer

def dictfetchall(cursor):
    """convierte resultados del cursor a diccionarios"""
    columns = [col[0] for col in cursor.description]
    return [dict(zip(columns, row)) for row in cursor.fetchall()]

@api_view(['GET','POST'])
def contacto_list(request):
    if request.method == 'GET':
        # llamar procedimiento almacenado para obtener todos los contactos 
        with connection.cursor() as cursor:
            cursor.execute("CALL sp_obtener_contactos()")
            contactos = dictfetchall(cursor)
            return Response(contactos)
        
    elif request.method == 'POST':
        # validar datos
        serializer = ContactoSerializer(data=request.data)
        if serializer.is_valid():
            # llamar a procedimiento almacenado para crear contacto
            with connection.cursor() as cursor:
                cursor.execute(
                    "CALL sp_crear_contacto(%s, %s, %s)",
                    [
                        serializer.validated_data['nombre'],
                        serializer.validated_data['numero'],
                        serializer.validated_data['correo']
                    ]
                )
                # Obtener el ID del nuevo contacto
                result = cursor.fetchone()
                nuevo_id = result[0] if result else None

            # obtener el contacto creado
            with connection.cursor() as cursor:
                cursor.execute("CALL sp_obtener_contacto (%s)", [nuevo_id])
                contacto = dictfetchall(cursor)[0]
                return Response(contacto, status=status.HTTP_201_CREATED)
        return  Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
@api_view(['GET', 'PUT', 'DELETE'])
def contacto_detail(request, pk):
    if request.method == 'GET':
        # Obtener un contacto por ID
        with connection.cursor() as cursor:
            cursor.execute("CALL sp_obtener_contacto(%s)", [pk])
            contactos = dictfetchall(cursor)
            if not contactos:
                return Response(status=status.HTTP_404_NOT_FOUND)
            return Response(contactos[0])
    
    elif request.method == 'PUT':
        # Actualizar contacto
        serializer = ContactoSerializer(data=request.data)
        if serializer.is_valid():
            with connection.cursor() as cursor:
                    cursor.execute(
                        "CALL sp_actualizar_contacto(%s, %s, %s, %s)",
                    [
                        pk,
                        serializer.validated_data['nombre'],
                        serializer.validated_data['numero'],
                        serializer.validated_data['correo']
                    ]
                )
            
                # Obtener el contacto actualizado
            with connection.cursor() as cursor:
                    cursor.execute("CALL sp_obtener_contacto(%s)", [pk])
                    contacto = dictfetchall(cursor)[0]
            
            return Response(contacto)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        # Eliminar contacto
        with connection.cursor() as cursor:
            cursor.execute("CALL sp_eliminar_contacto(%s)", [pk])
        return Response(status=status.HTTP_204_NO_CONTENT)