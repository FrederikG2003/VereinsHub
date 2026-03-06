import axios from 'axios';

const API_URL = 'http://localhost:3000';

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const role = localStorage.getItem('x-role') || 'mitglied';
    const userId = localStorage.getItem('x-user-id') || '4';

    if (role) {
        config.headers['x-role'] = role;
    }
    if (userId) {
        config.headers['x-user-id'] = userId;
    }

    return config;
}, (error) => {
    return Promise.reject(error);
});
