// не приклад
import React from 'react';
import { useParams, Link, Outlet } from 'react-router-dom';
import { fetchUser } from './data';

const UserProfileLayout = () => {
    // Отримуємо динамічний ID з батьківського маршруту
    const { userId } = useParams(); 
    const user = fetchUser(userId); // Отримуємо дані користувача через функцію

    return (
        <div className="profile-layout">
            
            {/* 1. СТАТИЧНА ЧАСТИНА */}
            <h2 className="profile-header">👤 Профіль: {user.name}</h2>
            <p className="profile-info">📍 {user.city} | Посада: {user.title}</p>
            <p className="profile-bio-text">{user.bio}</p>

            {/* 2. НАВІГАЦІЯ ВКЛАДКАМИ */}
            <nav className="profile-tabs">
                <Link to="posts" className="tab-link">Пости ({user.postsCount})</Link>
                <Link to="comments" className="tab-link">Коментарі ({user.commentsCount})</Link>
            </nav>

            {/* 3. ДИНАМІЧНА ЧАСТИНА: Рендер вмісту вкладки */}
            <div className="profile-content-area">
                <Outlet /> 
            </div>
        </div>
    );
};

export default UserProfileLayout;