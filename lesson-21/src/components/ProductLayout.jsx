import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';
import { fetchProduct } from './data';

const ProductLayout = () => {
    const { sku } = useParams();
    const product = fetchProduct(sku);

    // Обробка 404 (Товар не знайдено)
    if (!product) {
        return (
            <div className="product-layout error-box">
                <h2 className="error-title">❌ Помилка: Товар не знайдено</h2>
                <p className="error-message">Артикул "{sku}" не існує в нашому каталозі.</p>
            </div>
        );
    }

    return (
        <div className="product-layout product-container">
            <h2 className="product-main-title">🛍️ {product.name} (Артикул: {sku})</h2>
            <p className="product-price">{product.price.toLocaleString()} UAH</p>

            {/* Навігація вкладками (Відносні посилання) */}
            <nav className="product-tabs">
                <Link to="." className="tab-link">Опис</Link> 
                {/* "." означає індексний шлях: /product/:sku */}
                <Link to="reviews" className="tab-link">Відгуки</Link>
            </nav>

            {/* <Outlet /> - місце для рендерингу вмісту вкладки */}
            <div className="product-content-area">
                <Outlet context={{ product }} /> 
                {/* Використовуємо Outlet Context для передачі даних дочірнім елементам */}
            </div>
        </div>
    );
};

export default ProductLayout;