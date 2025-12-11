import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../ProductCard/ProductCard'; 
import { ProductProps as Product } from '../ProductCard/ProductProps'; 
import './ProductCarousel.css';

interface ProductCarouselProps {
    title: string;
    products: Product[];
    linkTo: string;
}

const newProducts: Product[] = [
    { id: 101, name: "SET DE 26 LLAVES COMBINADAS TOLSEN", price: "USD 74,40", priceUSD: 74.40, code: "015-15884", imageUrl: "/img/productos3_7749.jpg", isNew: true, isSoldOut: true },
    { id: 102, name: "CUCHILLO DESMONTAJE AISLADO TOLSEN", price: "USD 83,56", priceUSD: 83.56, code: "015-51416", imageUrl: "/img/productos3_7706.jpg", isNew: true },
    { id: 103, name: "MEZCLADOR DE PINTURA TOLSEN 140x600 mm", price: "USD 65,48", priceUSD: 65.48, code: "015-40104", imageUrl: "/img/productos3_7718.jpg", isNew: true, isSoldOut: true },
    { id: 104, name: "SET TOLSEN 13 DESTORNI. C/ AISLAMIENTO VDE", price: "USD 1.130", priceUSD: 1130.00, code: "015-38017", imageUrl: "/img/productos3_7731.jpg", isNew: true, isSoldOut: true },
    { id: 105, name: "GATO CARRO (IND.) 2 TON. 8.5kg", price: "USD 74,40", priceUSD: 74.40, code: "015-65462", imageUrl: "/img/productos3_6255.jpg", isNew: true },
    { id: 106, name: "AMOLADORA 125 mm 1200W", price: "USD 83,56", priceUSD: 83.56, code: "015-79527", imageUrl: "/img/productos3_6567.jpg", isNew: true },
];

const featuredProducts: Product[] = [
    { id: 201, name: "AMOLADORA 125 mm 1200W VELOC. REGULABLE", price: "USD 83,56", priceUSD: 83.56, code: "015-79527", imageUrl: "/img/productos3_6567.jpg", isFeatured: true },
    { id: 202, name: "GATO CARRO (IND.) 2 TON. 8.5kg", price: "USD 74,40", priceUSD: 74.40, code: "015-65462", imageUrl: "/img/productos3_6255.jpg", isFeatured: true },
    { id: 203, name: "ASPIRADORA TOLSEN MP20V", price: "USD 65,48", priceUSD: 65.48, code: "015-88580", imageUrl: "/img/productos3_6547.jpg", isFeatured: true },
    { id: 204, name: "CARRO HERRAMIENTAS CRUEDA COMPL. 175 Pcs", price: "USD 1.130", priceUSD: 1130.00, code: "015-65410", imageUrl: "/img/productos3_6520.jpg", isFeatured: true },
    { id: 205, name: "SET DE 26 LLAVES COMBINADAS TOLSEN", price: "USD 74,40", priceUSD: 74.40, code: "015-15884", imageUrl: "/img/productos3_7749.jpg", isFeatured: true },
    { id: 206, name: "CUCHILLO DESMONTAJE AISLADO TOLSEN", price: "USD 83,56", priceUSD: 83.56, code: "015-51416", imageUrl: "/img/productos3_7706.jpg", isFeatured: true },
];


const ProductCarousel: React.FC<ProductCarouselProps> = ({ title, products, linkTo }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const containerRef = useRef<HTMLDivElement>(null);
    const itemWidth = 280; 

    const handleScroll = (direction: 'prev' | 'next') => {
        if (!containerRef.current) return;

        const visibleItems = 4;
        const maxIndex = products.length - visibleItems; 
        
        let newIndex = currentIndex;
        if (direction === 'next' && currentIndex < maxIndex) {
            newIndex = currentIndex + 1;
        } else if (direction === 'prev' && currentIndex > 0) {
            newIndex = currentIndex - 1;
        }

        setCurrentIndex(newIndex);
        containerRef.current.style.transform = `translateX(-${newIndex * itemWidth}px)`;
    };

    return (
        <section className="product-carousel-section">
            
            <div className={`carousel-header`}>
                <h3 className="carousel-title">{title}</h3>
                <Link to={linkTo} className="header-link-arrow">
                    &gt;
                </Link>
            </div>
            
            <div className="carousel-wrapper">
                
                <button 
                    className="carousel-nav-button prev" 
                    onClick={() => handleScroll('prev')}
                    disabled={currentIndex === 0}
                >
                    &lt;
                </button>

                <div className="carousel-container" ref={containerRef}>
                    {products.map((product) => (
                        <ProductCard 
                            key={product.id}
                            id={product.id}
                            name={product.name}
                            price={product.price}
                            priceUSD={product.priceUSD}
                            code={product.code}
                            imageUrl={product.imageUrl}
                            isNew={product.isNew}
                            isFeatured={product.isFeatured}
                            isSoldOut={product.isSoldOut}
                        />
                    ))}
                </div>

                 <button 
                    className="carousel-nav-button next" 
                    onClick={() => handleScroll('next')}
                    disabled={currentIndex >= products.length - 4} 
                >
                    &gt;
                </button>
            </div>
        </section>
    );
};

export { newProducts, featuredProducts };
export default ProductCarousel;