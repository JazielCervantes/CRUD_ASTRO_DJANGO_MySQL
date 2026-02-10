from django.db import models

# Create your models here.

class Contacto(models.Model):
    nombre = models.CharField(max_length=100)
    numero = models.CharField(max_length=20)
    correo = models.EmailField(max_length=100)
    fecha_creacion = models.DateTimeField(auto_now_add=True)

    class Meta:
        db_table = 'contactos' 
        managed = False

    def __str__(self):
        return self.nombre



    