import React from 'react';
import { ProductProps } from './ProductProps'; 
import './ProductCard.css';

const ProductCard: React.FC<ProductProps> = ({ 
    id, 
    name, 
    price, 
    priceUSD, 
    code, 
    imageUrl, 
    isNew, 
    isFeatured, 
    isSoldOut 
}) => {
    return (
        <div className="product-card">
            <div className="product-badges">
                {isSoldOut && <span className="badge sold-out">AGOTADO</span>}
                {isNew && <span className="badge new">NUEVO</span>}
                {isFeatured && <span className="badge featured">DESTACADO</span>}
            </div>
            
            <div 
                className="product-image"
                style={{ backgroundImage: `url(${imageUrl})` }}
            >
            </div>

            <h4 className="product-name">{name}</h4>
            <p className="product-price">{price}</p>
            <p className="product-code">{code}</p>
            
            <button className="add-to-cart-btn">Ver Producto</button>
        </div>
    );
};

export default ProductCard;