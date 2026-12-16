import axios from 'axios';

const api = axios.create({
    baseURL: 'https://localhost:7088/api',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json'
    }
});

export const clearAuth = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('tokenExpiry');
    localStorage.removeItem('username');
    localStorage.removeItem('isAuthenticated');
};

export const getTokenExpiration = (): number | null => {
    const storedExpiry = localStorage.getItem('tokenExpiry');
    if (storedExpiry) {
        const expiry = Number(storedExpiry);
        if (!Number.isNaN(expiry)) return expiry;
    }

    const token = localStorage.getItem('token');
    if (!token) return null;

    try {
        const payload = token.split('.')[1];
        if (!payload) return null;

        const base64 = payload.replace(/-/g, '+').replace(/_/g, '/');
        const json = decodeURIComponent(
            atob(base64)
                .split('')
                .map((char) => '%' + char.charCodeAt(0).toString(16).padStart(2, '0'))
                .join('')
        );

        const exp = JSON.parse(json).exp;
        return typeof exp === 'number' ? exp * 1000 : null;
    } catch {
        return null;
    }
};

export const isAuthenticated = (): boolean => {
    const token = localStorage.getItem('token');
    const markedAuthenticated = localStorage.getItem('isAuthenticated') === 'true';

    if (!token || !markedAuthenticated) {
        clearAuth();
        return false;
    }

    const expiration = getTokenExpiration();
    if (expiration !== null && Date.now() >= expiration) {
        clearAuth();
        return false;
    }

    return true;
};

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');

    if (token) {
        const expiration = getTokenExpiration();
        if (expiration !== null && Date.now() >= expiration) {
            clearAuth();
            if (window.location.pathname !== '/') {
                window.location.replace('/');
            }
            return Promise.reject(new axios.AxiosError('Session expired'));
        }

        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (axios.isAxiosError(error) && error.response?.status === 401) {
            clearAuth();
            if (window.location.pathname !== '/') {
                window.location.replace('/');
            }
        }

        return Promise.reject(error);
    }
);

export default api;
