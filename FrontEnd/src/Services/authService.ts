import api from './api';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    username: string;
    email: string;
    password: string;
}

export interface LoginResponse {
    token: string;
    username: string;
    email: string;
    expiresAt: string;
}

const getJwtExpiration = (token: string): number | null => {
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

export const login = async (data: LoginRequest) => {
    const response = await api.post<LoginResponse>(
        '/login/login',
        data
    );

    const payload = response.data as LoginResponse & {
        accessToken?: string;
        jwtToken?: string;
    };

    const token = payload.token || payload.accessToken || payload.jwtToken;

    if (token) {
        localStorage.setItem('token', token);

        const expiresAt = payload.expiresAt
            ? new Date(payload.expiresAt).getTime()
            : getJwtExpiration(token);

        if (expiresAt) {
            localStorage.setItem('tokenExpiry', expiresAt.toString());
        }
    }

    localStorage.setItem('isAuthenticated', 'true');

    if (payload.username) {
        localStorage.setItem('username', payload.username);
    }

    return payload;
};

export const register = async (data: RegisterRequest) => {
    const response = await api.post(
        '/login/signup',
        data
    );

    return response.data;
};
