import React from 'react';

interface FeatureBannerProps {
    imageUrl: string;
    title: string;
    subtitle: string;
}

const FeatureBanner: React.FC<FeatureBannerProps> = ({ imageUrl, title, subtitle }) => {
    return (
        <a href="#" className="feature-banner">
            <div
                className="feature-banner-image"
                style={{ backgroundImage: `url(${imageUrl})` }}
            ></div>
            <div className="feature-banner-overlay">
                
                <div className="feature-banner-logo-strip">
                    TOLSEN
                </div>

            </div>
        </a>
    );
};

export default FeatureBanner;