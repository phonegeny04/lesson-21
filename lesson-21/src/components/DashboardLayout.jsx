import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const DashboardLayout = () => {
  return (
    <div className="dashboard-layout">
      
      {/* Бічне меню: СПІЛЬНА, СТАТИЧНА ЧАСТИНА МАКЕТА */}
      <nav className="dashboard-nav">
        <h3 className="nav-title">Меню Дашборду</h3>
  
        {/* ВІДНОСНІ посилання */}
        <Link 
          to="profile" 
          className="nav-link"
        >
          Профіль
        </Link>
        <Link 
          to="settings" 
          className="nav-link"
        >
          Налаштування
        </Link>
      </nav>

      {/* Основний контент: ЗМІННА ЧАСТИНА */}
      <main className="dashboard-content">
        <h2 className="content-heading">Динамічний контент</h2>
        
        {/* <Outlet /> - СЛОТ, куди вставляються дочірні компоненти */}
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;