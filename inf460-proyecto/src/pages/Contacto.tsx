import React from 'react';
import './Contacto.css';
import ContactForm from '../components/ContactForm/ContactForm';

const Contacto: React.FC = () => {
    return (
        <section className="contact-page-section">
            <div className="container">
                <h1 className="page-title">Contacto</h1>
                <p>
                    Contacta con nuestro equipo y en muy breve te daremos respuesta. Gracias por el tiempo.
                </p>
                
                <div className="contact-content-grid">
                    <div className="form-column">
                        <h2>Formulario de contacto</h2>
                        <ContactForm />
                    </div>
                    
                    <div className="info-column">
                        <h2>Información de Contacto</h2>
                        <p><strong>Email:</strong> ventas@tolsen.com</p>
                        <p><strong>Dirección:</strong> Av. Principal 123, Montevideo, Uruguay</p>
                        <p><strong>Teléfono:</strong> +598 2 XXX XXX</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contacto;