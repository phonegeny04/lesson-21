// ==========================================================
// ІМІТАЦІЯ БАЗИ ДАНИХ КОРИСТУВАЧІВ
// ==========================================================
export const MOCK_USERS = {
    '1': { 
        name: 'Олена Коваль', 
        title: 'Front-end розробник', 
        city: 'Київ',
        bio: 'Люблю React, гарний дизайн та каву.',
        postsCount: 12,
        commentsCount: 35
    },
    '2': { 
        name: 'Максим Мельник', 
        title: 'React-архітектор', 
        city: 'Львів',
        bio: 'Експерт з оптимізації та чистого коду.',
        postsCount: 28,
        commentsCount: 91
    }
};

const DEFAULT_USER = { 
    name: 'Невідомий Гість', 
    title: 'Недоступно', 
    city: 'Невідомо',
    bio: 'Профіль не знайдено. Можливо, введено некоректний ID.',
    postsCount: 0,
    commentsCount: 0
};

// Функція для отримання загальної інформації про користувача
export const fetchUser = (id) => {
    return MOCK_USERS[id] || DEFAULT_USER;
};


// ==========================================================
// ІМІТАЦІЯ ДАНИХ ПОСТІВ ТА КОМЕНТАРІВ
// ==========================================================
export const MOCK_POSTS = {
    '1': ['React Hooks Deep Dive', 'Understanding Context API', 'Стилі у React'],
    '2': ['State Management Best Practices', 'Advanced Component Patterns', 'Optimizing Build Size', 'Чому Redux все ще потрібен'],
};

export const MOCK_COMMENTS = {
    '1': ['Корисна стаття!', 'Дякую за приклад.', 'Непогано.'],
    '2': ['Згоден з цим підходом.', 'Чудовий аналіз.', 'Варто спробувати.'],
};

// ==========================================================
// ДАНІ ДЛЯ ДЗ: ІМІТАЦІЯ БАЗИ ДАНИХ ПРОДУКТІВ
// ==========================================================
export const MOCK_PRODUCTS = {
    'P001': {
        name: 'Ноутбук "Alpha X1"',
        sku: 'P001',
        price: 35000,
        description: 'Потужний ноутбук для розробки та геймінгу. 32GB RAM.',
        reviews: ['Чудовий екран!', 'Трохи важкий.'],
    },
    'P002': {
        name: 'Монітор "View 4K"',
        sku: 'P002',
        price: 12000,
        description: '27-дюймовий 4K-монітор з високою точністю кольорів.',
        reviews: ['Співвідношення ціна/якість супер.', 'Потрібне калібрування.'],
    },
};

const DEFAULT_PRODUCT = null; // Використовуємо null для позначення, що товар не знайдено

export const fetchProduct = (sku) => {
    return MOCK_PRODUCTS[sku] || DEFAULT_PRODUCT;
};