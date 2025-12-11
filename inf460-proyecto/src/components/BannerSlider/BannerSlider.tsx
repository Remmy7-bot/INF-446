import React, { useState } from 'react';
import './BannerSlider.css'; 

const slides = [
    { id: 1, imageUrl: "/img/presentaciones0_8071.jpg", caption: "La gama de herramientas más completa." },
    { id: 2, imageUrl: "/img/presentaciones0_4512.jpg", caption: "Garantía de 24 meses" },
    { id: 3, imageUrl: "/img/presentaciones0_4521.jpg", caption: "MP20V: Una batería, todas las herramientas." },
    { id: 4, imageUrl: "/img/presentaciones0_4514.jpg", caption: "Herramientas de Alto Rendimiento." },
    { id: 5, imageUrl: "/img/presentaciones0_8064.jpg", caption: "Innovación y Calidad TOLSEN." },
    { id: 6, imageUrl: "/img/presentaciones0_8065.jpg", caption: "Descubre la Nueva Línea Industrial." },
    { id: 7, imageUrl: "/img/presentaciones0_8067.jpg", caption: "Precios imbatibles." },
    { id: 8, imageUrl: "/img/presentaciones0_8071.jpg", caption: "Herramientas Profesionales." },
];

const SLIDES_PER_VIEW = 3;

const BannerSlider: React.FC = () => {
    const [currentSlide, setCurrentSlide] = useState(0);

    const maxIndex = slides.length - SLIDES_PER_VIEW; 

    const prevSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide === 0 ? 0 : prevSlide - 1));
    };

    const nextSlide = () => {
        setCurrentSlide((prevSlide) => (prevSlide >= maxIndex ? maxIndex : prevSlide + 1));
    };

    const transformValue = `translateX(-${currentSlide * (100 / SLIDES_PER_VIEW)}%)`;

    return (
        <div className="banner-slider">
            
            <button 
                className={`nav-button prev ${currentSlide === 0 ? 'disabled' : ''}`} 
                onClick={prevSlide}
                disabled={currentSlide === 0}
            >
                &lt;
            </button>

            <div 
                className="slide-container"
                style={{ 
                    transform: transformValue, 
                    width: `${(slides.length / SLIDES_PER_VIEW) * 100}%` 
                }}
            >
                {slides.map((slide, index) => (
                    <div
                        key={`${slide.id}-${index}`} 
                        className="slide"
                        style={{ backgroundImage: `url(${slide.imageUrl})` }}
                    >
                    </div>
                ))}
            </div>

            <button 
                className={`nav-button next ${currentSlide >= maxIndex ? 'disabled' : ''}`} 
                onClick={nextSlide}
                disabled={currentSlide >= maxIndex}
            >
                &gt;
            </button>
        </div>
    );
};

export default BannerSlider;