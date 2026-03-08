import axios from 'axios';
import Cookies from 'js-cookie';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/v1';

const apiClient = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// ── Request interceptor: attach auth token ──
apiClient.interceptors.request.use((config) => {
    const token = Cookies.get('auth-token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

// ── Response interceptor: handle 401 & unwrap ──
apiClient.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config as
            | (typeof error.config & { _retry?: boolean; headers?: Record<string, string> })
            | undefined;

        // Auto-refresh on 401
        if (error.response?.status === 401 && originalRequest && !originalRequest._retry) {
            originalRequest._retry = true;

            const refreshToken = Cookies.get('refresh-token');
            if (!refreshToken) {
                Cookies.remove('auth-token');
                Cookies.remove('refresh-token');
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }

                return Promise.reject(error);
            }

            try {
                const { data } = await axios.post(`${API_BASE_URL}/auth/refresh`, {
                    refresh_token: refreshToken,
                });

                const newToken = data.data?.token ?? data.token;
                const newRefresh = data.data?.refresh_token ?? data.refresh_token;

                if (typeof newToken !== 'string' || newToken.trim().length === 0) {
                    throw new Error('Invalid refresh response');
                }

                Cookies.set('auth-token', newToken, { expires: 7 });
                if (typeof newRefresh === 'string' && newRefresh.trim().length > 0) {
                    Cookies.set('refresh-token', newRefresh, { expires: 30 });
                }

                originalRequest.headers = originalRequest.headers || {};
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return apiClient(originalRequest);
            } catch {
                // Refresh failed — clear tokens and redirect to login
                Cookies.remove('auth-token');
                Cookies.remove('refresh-token');
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }
            }
        }

        return Promise.reject(error);
    },
);

export default apiClient;
