import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css'; 

const Footer: React.FC = () => {
    return (
        <footer className="main-footer">
            <div className="container footer-grid">
                
                {/* Columna 1: Inicio */}
                <div className="footer-col">
                    <h3>Inicio</h3>
                    <ul>
                        <li><Link to="/">Inicio</Link></li>
                        <li><Link to="/destacados">Destacados</Link></li>
                        <li><Link to="/nuevos">Nuevos</Link></li>
                        <li><Link to="/contacto">Contacto</Link></li>
                    </ul>
                </div>

                {/* Columna 2: Tienda / Categorías */}
                <div className="footer-col">
                    <h3>Tienda</h3>
                    <ul>
                        <li><Link to="/tienda/electricas">Herramientas Eléctricas</Link></li>
                        <li><Link to="/tienda/bateria">Herramientas a Batería</Link></li>
                        <li><Link to="/tienda/mano">Herramientas de Mano</Link></li>
                        <li><Link to="/tienda/accesorios">Accesorios</Link></li>
                        {/* Puedes añadir más categorías aquí */}
                    </ul>
                </div>

                {/* Columna 3: Contáctanos */}
                <div className="footer-col">
                    <h3>Contáctanos</h3>
                    <p>ventas@tolsen.com</p>
                    <p>Av. Principal 123, Montevideo, Uruguay</p>
                    <p className="privacy-link">
                        <Link to="/privacidad">Política de Privacidad</Link>
                    </p>
                </div>

                {/* Columna 4: Únete! / Redes Sociales */}
                <div className="footer-col social-col">
                    <h3>¡Únete!</h3>
                    <div className="social-icons">
                        {/* Reemplaza por los íconos o componentes de íconos que uses (ej: react-icons) */}
                        <i className="fa fa-play-circle social-icon youtube"></i> {/* YouTube */}
                        <i className="fa fa-instagram social-icon instagram"></i> {/* Instagram */}
                        <i className="fa fa-facebook social-icon facebook"></i> {/* Facebook */}
                        <i className="fa fa-twitter social-icon twitter"></i> {/* Twitter */}
                    </div>
                    {/* Reemplazé la imagen del logo por texto, se puede usar <img> si la tienes */}
                    <div className="tolsen-brand-bottom">
                         TOLSEN
                    </div>
                </div>

            </div>
            
            {/* Derechos de Autor */}
            <div className="copyright-bar">
                <div className="container">
                    © 2025 TOLSEN. Todos los derechos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;