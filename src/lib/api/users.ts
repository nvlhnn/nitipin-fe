import apiClient from './client';
import type { ApiResponse, User } from '../types';

export const usersApi = {
    getMe: () =>
        apiClient.get<ApiResponse<User>>('/users/me').then((r) => r.data.data),

    updateMe: (dto: Partial<Pick<User, 'name' | 'username' | 'bio' | 'phone' | 'city' | 'address' | 'postal_code'>>) =>
        apiClient.put<ApiResponse<User>>('/users/me', dto).then((r) => r.data.data),

    getByUsername: (username: string) =>
        apiClient.get<ApiResponse<User>>(`/users/by-username/${username}`).then((r) => r.data.data),

    getById: (id: string) =>
        apiClient.get<ApiResponse<User>>(`/users/${id}`).then((r) => r.data.data),

    changePassword: (current_password: string, new_password: string) =>
        apiClient.put('/users/me/password', { current_password, new_password }),

    deleteMe: (password?: string) =>
        apiClient.delete('/users/me', {
            data: password ? { password } : {},
        }),
};
