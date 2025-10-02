import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DashboardLayout from './components/DashboardLayout';
import HomePage from './components/HomePage';
import Profile from './components/Profile';
import Settings from './components/Settings';
import About from './components/About'; 
import UserProfile from './components/UserProfile'; 

// Самостійне завдання
import UserProfileLayout from './components/UserProfileLayout';
import UserPosts from './components/UserPosts'; 
import UserComments from './components/UserComments'; 

// ДЗ
import ProductLayout from './components/ProductLayout';
import ProductDescription from './components/ProductDescription';
import ProductReviews from './components/ProductReviews';

import './App.css'; 

const App = () => {
  return (
    <BrowserRouter>
      <div className="container">
        <h1 className="main-title">
          React Nested Routing
        </h1>
        
        <Routes>
          {/* Базові маршрути */}
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<About />} />
          
          {/* ДИНАМІЧНИЙ МАРШРУТ */}
          <Route path="/user/:id" element={<UserProfile />} /> 
          
          {/* БАТЬКІВСЬКИЙ МАРШРУТ: надає спільний макет DashboardLayout */}
          <Route path="/dashboard" element={<DashboardLayout />}>
            
            {/* 1. Індексний маршрут: рендериться, якщо URL точно /dashboard */}
            <Route index element={<div className="default-content">
              Оберіть пункт меню зліва для перегляду контенту.</div>} />
            
            {/* 2. Дочірній маршрут: /dashboard/profile */}
            <Route path="profile" element={<Profile />} />
            
            {/* 3. Дочірній маршрут: /dashboard/settings */}
            <Route path="settings" element={<Settings />} />
          
          </Route>

          {/* код завдання */}
          <Route path="/users/:userId" element={<UserProfileLayout />}>
            
            {/* Індексний маршрут: /users/:userId */}
            <Route index element={<div className="profile-default">Оберіть вкладку.</div>} />
            
            {/* Дочірній 1: /users/:userId/posts */}
            <Route path="posts" element={<UserPosts />} />
            
            {/* Дочірній 2: /users/:userId/comments */}
            <Route path="comments" element={<UserComments />} />
            
          </Route>

          {/* ДЗ (Продукти) */}
          <Route path="/product/:sku" element={<ProductLayout />}>
              {/* Індексний: /product/:sku */}
              <Route index element={<ProductDescription />} /> 
              {/* Дочірній: /product/:sku/reviews */}
              <Route path="reviews" element={<ProductReviews />} />
          </Route>
                  
          {/* Обробка помилок */}
          <Route path="*" element={<div className="error-404">404: Сторінку не знайдено :(</div>} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;