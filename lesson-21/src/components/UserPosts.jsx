// не приклад
import React from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_POSTS } from './data'; // Імпорт даних постів

const UserPosts = () => {
    const { userId } = useParams();
    const posts = MOCK_POSTS[userId] || ['У цього користувача поки що немає постів.'];

    return (
        <div className="tab-box posts-box">
            <h4 className="tab-title-small">📝 Пости користувача #{userId}</h4>
            <ul className="data-list">
                {posts.map((post, index) => (
                    <li key={index} className="data-item post-item">{post}</li>
                ))}
            </ul>
        </div>
    );
};

export default UserPosts;