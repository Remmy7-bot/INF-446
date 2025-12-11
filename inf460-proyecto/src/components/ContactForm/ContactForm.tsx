import React from 'react';

const ContactForm: React.FC = () => {
    return (
        <form className="contact-form">
            
            <input type="text" placeholder="Nombre y apellido *" required />

            <input type="text" placeholder="Asunto" />
            
            <div className="form-row-2">
                <input type="tel" placeholder="Teléfono *" required />
                <input type="email" placeholder="Email *" required />
            </div>

            <textarea placeholder="Mensaje *" required></textarea>

            <input type="text" placeholder="Empresa" />
            
            <select>
                <option value="">Uruguay</option>
                <option value="UY">Uruguay</option>
            </select>
            
            <div className="submit-btn-row">
                <button type="submit" className="submit-btn">Enviar</button>
                <p className="privacy-text">
                    Los datos suministrados son confidenciales y serán tratados como privados. Gracias por el interés.
                </p>
            </div>
        </form>
    );
};

export default ContactForm;