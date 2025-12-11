import React from 'react';
import './CategoryGrid.css';

interface Category {
    id: number;
    name: string;
    imageUrl: string;
}
const categories: Category[] = [
    { id: 1, name: "CONSUMIBLES", imageUrl: "/img/productos3_7706.jpg" }, 
    { id: 2, name: "HERRAMIENTAS ELÉCTRICAS", imageUrl: "/img/productos3_6567.jpg" },
    { id: 3, name: "GENERADORES", imageUrl: "/img/productos3_7782.jpg" },
    { id: 4, name: "HERRAMIENTAS A BATERÍA", imageUrl: "/img/productos3_6533.jpg" },
    { id: 5, name: "HERRAMIENTAS A COMBUSTIÓN", imageUrl: "/img/presentaciones0_8071.jpg" },
    { id: 6, name: "HERRAMIENTAS DE MANO", imageUrl: "/img/productos3_7749.jpg" },
    { id: 7, name: "HERRAMIENTAS DE JARDÍN", imageUrl: "/img/productos3_6538.jpg" },
    { id: 8, name: "ACCESORIOS", imageUrl: "/img/productos3_7731.jpg" },
    { id: 9, name: "AUTOMOTRIZ", imageUrl: "/img/productos3_6255.jpg" },
    { id: 10, name: "PRÓXIMOS ARRIBOS", imageUrl: "/img/productos3_7718.jpg" },
];

const CategoryGrid: React.FC = () => {
    return (
        <section className="category-grid-container">
            <div className="category-grid">
                {categories.map((category) => (
                    <div key={category.id} className="category-item">
                        <div 
                            className="category-image"
                            style={{ backgroundImage: `url(${category.imageUrl})` }}
                        >
                        </div>
                        <p className="category-name">{category.name}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default CategoryGrid;