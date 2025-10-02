// не приклад
import React from 'react';
import { useParams } from 'react-router-dom';
import { MOCK_COMMENTS } from './data'; // Імпорт даних коментарів

const UserComments = () => {
    const { userId } = useParams();
    const comments = MOCK_COMMENTS[userId] || ['У цього користувача немає коментарів.'];

    return (
        <div className="tab-box comments-box">
            <h4 className="tab-title-small">💬 Коментарі користувача #{userId}</h4>
            <ul className="data-list">
                {comments.map((comment, index) => (
                    <li key={index} className="data-item comment-item">"{comment}"</li>
                ))}
            </ul>
        </div>
    );
};

export default UserComments;
