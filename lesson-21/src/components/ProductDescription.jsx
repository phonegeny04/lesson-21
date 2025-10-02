import React from 'react';
import { useOutletContext } from 'react-router-dom';

const ProductDescription = () => {
    // Отримуємо дані про продукт із батьківського Outlet Context
    const { product } = useOutletContext(); 
    
    return (
        <div className="tab-content description-content">
            <h4 className="tab-content-title">Детальний опис</h4>
            <p>{product.description}</p>
        </div>
    );
};

export default ProductDescription;