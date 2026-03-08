import apiClient from './client';
import type { ApiResponse, PaginatedResponse, Order, OrderQueryDto, UpdateOrderStatusDto } from '../types';

export const ordersApi = {
    getMine: (query?: OrderQueryDto) =>
        apiClient.get<PaginatedResponse<Order>>('/orders', { params: query }).then((r) => r.data),

    getOne: (id: string) =>
        apiClient.get<ApiResponse<Order>>(`/orders/${id}`).then((r) => r.data.data),

    updateStatus: (id: string, dto: UpdateOrderStatusDto) =>
        apiClient.put<ApiResponse<Order>>(`/orders/${id}/status`, dto).then((r) => r.data.data),

    initiatePayment: (id: string, payment_method: string) =>
        apiClient.post<ApiResponse<Order>>(`/orders/${id}/pay`, { payment_method }).then((r) => r.data.data),
};
