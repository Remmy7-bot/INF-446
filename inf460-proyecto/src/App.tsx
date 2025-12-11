import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';

import Home from './pages/Home';
import Contacto from './pages/Contacto';
import DatosEnviados from './pages/DatosEnviados';
import Nuevos from './pages/Nuevos';
import Destacados from './pages/Destacados';

import './App.css';

const App: React.FC = () => {
    return (
        <BrowserRouter>
            <Header />
            <main>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/contacto" element={<Contacto />} />
                    <Route path="/datos-enviados" element={<DatosEnviados />} />
                    <Route path="/nuevos" element={<Nuevos />} />
                    <Route path="/destacados" element={<Destacados />} />
                </Routes>
            </main>
            <Footer />
        </BrowserRouter>
    );
};

export default App;