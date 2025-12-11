// src/pages/DatosEnviados.tsx
import React from 'react';
import { useLocation } from 'react-router-dom'; 

const DatosEnviados: React.FC = () => {
  const location = useLocation();
  const formData = location.state?.data || {};


  return (
    <div className="datos-enviados-page container">
      <h1>¡Gracias por contactarnos, {formData.nombre || 'Cliente'}!</h1>
      <p>Hemos recibido correctamente tu mensaje. Un representante te contactará pronto.</p>
      
      <h2>Resumen de los datos enviados (Requisito G)</h2>
      <div className="resumen-datos">
        {/* Aquí mostramos la información recibida */}
        <p><strong>Nombre y Apellido:</strong> {formData.nombre}</p>
        <p><strong>Teléfono:</strong> {formData.telefono}</p>
        <p><strong>Email:</strong> {formData.email}</p>
        <p><strong>Asunto:</strong> {formData.asunto}</p>
        <p><strong>Mensaje:</strong> {formData.mensaje}</p>
        <p><strong>Empresa:</strong> {formData.empresa}</p>
      </div>
      
      {/* Puedes añadir un enlace para volver a la página principal */}
      <a href="/">Volver al Inicio</a>
    </div>
  );
};

export default DatosEnviados;