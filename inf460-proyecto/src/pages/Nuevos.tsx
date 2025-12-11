import React from 'react';
import ProductCard from '../components/ProductCard/ProductCard'; 
import { newProducts } from '../components/ProductCarousel/ProductCarousel'; 
import { ProductProps as Product } from '../components/ProductCard/ProductProps';
import './Nuevos.css';

const Nuevos: React.FC = () => {

    return (
        <section className="new-products-page">
            <h1 className="page-title">Productos Nuevos</h1>
            <div className="new-product-grid product-grid">
                {newProducts.map((product: Product) => (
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
        </section>
    );
};

export default Nuevos;