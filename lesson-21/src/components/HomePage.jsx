import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => (
  <div className="home-page-box">
    <h1 className="page-heading">🏠 Головна сторінка</h1>
    <p>Це статична сторінка. Натисніть "Дашборд" для перегляду вкладеної навігації.</p>
    <Link to="/dashboard" className="nav-button">
      Перейти до Дашборду
    </Link>
  </div>
);

export default HomePage;