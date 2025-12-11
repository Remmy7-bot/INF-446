import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Header.css';

const Header: React.FC = () => {
    return (
        <header className="main-header">
            <div className="header-top-bar">
                <div className="container top-bar-content">
                    <div className="top-bar-social">
                        <a href="#" aria-label="Email">📧</a>
                        <a href="#" aria-label="Instagram">📷</a>
                        <a href="#" aria-label="Facebook">📘</a>
                        <a href="#" aria-label="YouTube">▶️</a>
                    </div>
                    <div className="top-bar-contact">
                        <Link to="/contacto">Contacto</Link>
                    </div>
                </div>
            </div>
          
            <div className="header-main-bar">
                <div className="container main-bar-content">
                    <div className="logo">
                        <Link to="/">
                            <span className="logo-text">TOLSEN</span> 
                        </Link>
                    </div>
                    <div className="search-bar">
                        <input type="text" placeholder="Buscar..." aria-label="Buscar productos" />
                        <button className="search-button">🔍</button>
                    </div>
                </div>
            </div>

            
            <nav className="header-nav-main">
                <div className="container nav-main-content">
                    <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>INICIO</NavLink>
                    <NavLink to="/destacados" className={({ isActive }) => isActive ? 'active' : ''}>DESTACADOS</NavLink>
                    <NavLink to="/nuevos" className={({ isActive }) => isActive ? 'active' : ''}>NUEVOS</NavLink>
                    <NavLink to="/registra-herramienta" className={({ isActive }) => isActive ? 'active' : ''}>REGISTRA TU HERRAMIENTA</NavLink>
                    <NavLink to="/contacto" className={({ isActive }) => `contact-btn ${isActive ? 'active' : ''}`}>CONTACTO</NavLink>
                </div>
            </nav>

        </header>
    );
};

export default Header;