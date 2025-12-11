import React from 'react';
import ProductCard from '../components/ProductCard/ProductCard'; 
import { featuredProducts } from '../components/ProductCarousel/ProductCarousel'; 
import { ProductProps as Product } from '../components/ProductCard/ProductProps';
import './Destacados.css';

const Destacados: React.FC = () => {

    return (
        <section className="featured-products-page">
            <h1 className="page-title">Productos Destacados</h1>
            <div className="featured-product-grid product-grid">
                {featuredProducts.map((product: Product) => (
                    <ProductCard 
                        key={product.id}
                        id={product.id}
                        name={product.name}
                        price={product.price}
                        priceUSD={product.priceUSD}
                        code={product.code}
                        imageUrl={product.imageUrl}
                        isFeatured={product.isFeatured}
                        isNew={product.isNew}
                        isSoldOut={product.isSoldOut}
                    />
                ))}
            </div>
        </section>
    );
};

export default Destacados;