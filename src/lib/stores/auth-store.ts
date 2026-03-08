import { create } from 'zustand';
import Cookies from 'js-cookie';
import { authApi } from '../api/auth';
import { usersApi } from '../api/users';
import type { User } from '../types';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isLoading: boolean;

    login: (email: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string, username?: string) => Promise<void>;
    googleLogin: (idToken: string) => Promise<void>;
    logout: () => Promise<void>;
    fetchUser: () => Promise<void>;
    setUser: (user: User | null) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
    user: null,
    isAuthenticated: !!Cookies.get('auth-token'),
    isLoading: false,

    login: async (email, password) => {
        set({ isLoading: true });
        try {
            const res = await authApi.login(email, password);
            Cookies.set('auth-token', res.token, { expires: 7 });
            Cookies.set('refresh-token', res.refresh_token, { expires: 30 });
            set({ user: res.user, isAuthenticated: true });
        } finally {
            set({ isLoading: false });
        }
    },

    register: async (name, email, password, username) => {
        set({ isLoading: true });
        try {
            const res = await authApi.register(name, email, password, username);
            Cookies.set('auth-token', res.token, { expires: 7 });
            Cookies.set('refresh-token', res.refresh_token, { expires: 30 });
            set({ user: res.user, isAuthenticated: true });
        } finally {
            set({ isLoading: false });
        }
    },

    googleLogin: async (idToken) => {
        set({ isLoading: true });
        try {
            const res = await authApi.google(idToken);
            Cookies.set('auth-token', res.token, { expires: 7 });
            Cookies.set('refresh-token', res.refresh_token, { expires: 30 });
            set({ user: res.user, isAuthenticated: true });
        } finally {
            set({ isLoading: false });
        }
    },

    logout: async () => {
        try {
            await authApi.logout();
        } catch {
            // Ignore errors — clear tokens regardless
        }
        Cookies.remove('auth-token');
        Cookies.remove('refresh-token');
        set({ user: null, isAuthenticated: false });
    },

    fetchUser: async () => {
        try {
            const user = await usersApi.getMe();
            set({ user, isAuthenticated: true });
        } catch {
            set({ user: null, isAuthenticated: false });
        }
    },

    setUser: (user) => set({ user, isAuthenticated: !!user }),
}));
