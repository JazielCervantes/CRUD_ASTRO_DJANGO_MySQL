import React from 'react';
import './ContactoCard.css';

const ContactoCard = ({ contacto, onEdit, onDelete }) => {
  return (
    <div className="contacto-card">
      <div className="contacto-header">
        <h3>{contacto.nombre}</h3>
      </div>
      <div className="contacto-body">
        <p><strong>📱 Número:</strong> {contacto.numero}</p>
        <p><strong>📧 Correo:</strong> {contacto.correo}</p>
      </div>
      <div className="contacto-footer">
        <button className="btn-edit" onClick={() => onEdit(contacto)}>
          Editar
        </button>
        <button className="btn-delete" onClick={() => onDelete(contacto.id)}>
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default ContactoCard;