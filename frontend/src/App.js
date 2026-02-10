import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ContactoCard from './components/ContactoCard';
import './App.css';

const API_URL = 'http://localhost:8000/api/contactos/';

function App() {
  const [contactos, setContactos] = useState([]);
  const [formData, setFormData] = useState({
    nombre: '',
    numero: '',
    correo: ''
  });
  const [editando, setEditando] = useState(false);
  const [idEditando, setIdEditando] = useState(null);

  // Cargar contactos al iniciar
  useEffect(() => {
    cargarContactos();
  }, []);

  const cargarContactos = async () => {
    try {
      const response = await axios.get(API_URL);
      setContactos(response.data);
    } catch (error) {
      console.error('Error al cargar contactos:', error);
      alert('Error al cargar los contactos');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      if (editando) {
        // Actualizar contacto
        await axios.put(`${API_URL}${idEditando}/`, formData);
        alert('Contacto actualizado exitosamente');
      } else {
        // Crear nuevo contacto
        await axios.post(API_URL, formData);
        alert('Contacto creado exitosamente');
      }
      
      // Limpiar formulario y recargar
      setFormData({ nombre: '', numero: '', correo: '' });
      setEditando(false);
      setIdEditando(null);
      cargarContactos();
    } catch (error) {
      console.error('Error al guardar contacto:', error);
      alert('Error al guardar el contacto');
    }
  };

  const handleEdit = (contacto) => {
    setFormData({
      nombre: contacto.nombre,
      numero: contacto.numero,
      correo: contacto.correo
    });
    setEditando(true);
    setIdEditando(contacto.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este contacto?')) {
      try {
        await axios.delete(`${API_URL}${id}/`);
        alert('Contacto eliminado exitosamente');
        cargarContactos();
      } catch (error) {
        console.error('Error al eliminar contacto:', error);
        alert('Error al eliminar el contacto');
      }
    }
  };

  const cancelarEdicion = () => {
    setFormData({ nombre: '', numero: '', correo: '' });
    setEditando(false);
    setIdEditando(null);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>📇 Gestión de Contactos</h1>
      </header>

      <div className="form-container">
        <h2>{editando ? 'Editar Contacto' : 'Nuevo Contacto'}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="nombre"
            placeholder="Nombre completo"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
          <input
            type="tel"
            name="numero"
            placeholder="Número de teléfono"
            value={formData.numero}
            onChange={handleChange}
            required
          />
          <input
            type="email"
            name="correo"
            placeholder="Correo electrónico"
            value={formData.correo}
            onChange={handleChange}
            required
          />
          <div className="button-group">
            <button type="submit" className="btn-submit">
              {editando ? 'Actualizar' : 'Guardar'}
            </button>
            {editando && (
              <button type="button" className="btn-cancel" onClick={cancelarEdicion}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="contactos-container">
        <h2>Lista de Contactos ({contactos.length})</h2>
        <div className="contactos-grid">
          {contactos.length === 0 ? (
            <p className="no-contactos">No hay contactos registrados</p>
          ) : (
            contactos.map(contacto => (
              <ContactoCard
                key={contacto.id}
                contacto={contacto}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;