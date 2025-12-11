import React from 'react';
import BannerSlider from '../components/BannerSlider/BannerSlider';
import FeatureBanner from '../components/FeatureBanner/FeatureBanner';
import CategoryGrid from '../components/CategoryGrid/CategoryGrid';
import ProductCarousel, { newProducts, featuredProducts } from '../components/ProductCarousel/ProductCarousel';
import './Home.css';

const Home: React.FC = () => {
    return (
        <main>
            <CategoryGrid />
            
            <BannerSlider />
            
            <ProductCarousel
                title="Nuevos Productos"
                products={newProducts}
                linkTo="/nuevos"
            />

            <ProductCarousel
                title="Recomendados"
                products={featuredProducts}
                linkTo="/destacados"
            />
            
            <h2 style={{ 
                textAlign: 'center', 
                margin: '40px 0 20px 0',
                fontSize: '1.8em',
                fontWeight: 900
            }}>
                HERRAMIENTAS MANUALES, ELÉCTRICAS A BATERÍA, COMBUSTIÓN
            </h2>
            
            <section className="feature-banner-section">
                
                <FeatureBanner
                    imageUrl="/img/filename476.jpg"
                    title="TOUGH TOOLS"
                    subtitle="FOR REAL JOB SITE"
                />

                <FeatureBanner
                    imageUrl="/img/filename510.jpg"
                    title="THE TOOLS"
                    subtitle="TO MAKE THINGS HAPPEN"
                />

                <FeatureBanner
                    imageUrl="/img/filename479.jpg"
                    title="PERFORMS"
                    subtitle="AS EXPECTED"
                />
            </section>
        </main>
    );
};

export default Home;