import React from 'react';
import { useParams } from 'react-router-dom';

const fetchUser = (id) => {
    const users = {
        '1': { name: 'Олена', title: 'Front-end розробник' },
        '2': { name: 'Максим', title: 'React-архітектор' },
        'default': { name: 'Невідомий', title: 'Гість' },
    };
    return users[id] || users['default'];
};

const UserProfile = () => {
    const { id } = useParams(); 
    const user = fetchUser(id);

    return (
        <div className="content-box user-profile-box">
            <h2 className="content-title">👤 Профіль користувача #{id}</h2>
            
            <div className="user-details">
                <p>Ім'я: <strong>{user.name}</strong></p>
                <p>Посада: <strong>{user.title}</strong></p>
            </div>

            <p className="path-info">URL: /user/{id}. Спробуйте змінити ID в адресному рядку!</p>
        </div>
    );
};

export default UserProfile;