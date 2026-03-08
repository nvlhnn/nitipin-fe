import apiClient from './client';
import type { ApiResponse, AuthResponse } from '../types';

export const authApi = {
    login: (email: string, password: string) =>
        apiClient.post<ApiResponse<AuthResponse>>('/auth/login', { email, password }).then((r) => r.data.data),

    register: (name: string, email: string, password: string, username?: string) =>
        apiClient.post<ApiResponse<AuthResponse>>('/auth/register', { name, email, password, username }).then((r) => r.data.data),

    google: (id_token: string) =>
        apiClient.post<ApiResponse<AuthResponse>>('/auth/google', { id_token }).then((r) => r.data.data),

    refresh: (refresh_token: string) =>
        apiClient.post<ApiResponse<{ token: string; refresh_token: string }>>('/auth/refresh', { refresh_token }).then((r) => r.data.data),

    logout: () =>
        apiClient.post('/auth/logout'),

    forgotPassword: (email: string) =>
        apiClient.post('/auth/forgot-password', { email }),

    resetPassword: (token: string, password: string) =>
        apiClient.post('/auth/reset-password', { token, password }),

    verifyEmailConfirm: (token: string) =>
        apiClient.post('/auth/verify-email/confirm', { token }),
};
