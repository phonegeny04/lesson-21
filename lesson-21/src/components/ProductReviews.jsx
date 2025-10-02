import React from 'react';
import { useOutletContext } from 'react-router-dom';

const ProductReviews = () => {
    // Отримуємо дані про продукт із батьківського Outlet Context
    const { product } = useOutletContext();
    
    return (
        <div className="tab-content reviews-content">
            <h4 className="tab-content-title">Відгуки користувачів ({product.reviews.length})</h4>
            <ul className="review-list">
                {product.reviews.map((review, index) => (
                    <li key={index} className="review-item">"{review}"</li>
                ))}
            </ul>
            {product.reviews.length === 0 && <p>Наразі відгуків немає.</p>}
        </div>
    );
};

export default ProductReviews;