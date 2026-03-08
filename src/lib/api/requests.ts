import apiClient from './client';
import type { ApiResponse, PaginatedResponse, ItemRequest, CreateItemRequestDto, ItemRequestQueryDto } from '../types';

export const requestsApi = {
    getAll: (query?: ItemRequestQueryDto) =>
        apiClient.get<PaginatedResponse<ItemRequest>>('/requests', { params: query }).then((r) => r.data),

    getMine: (status?: string, page?: number, per_page?: number) =>
        apiClient.get<PaginatedResponse<ItemRequest>>('/requests/me', { params: { status, page, per_page } }).then((r) => r.data),

    getOne: (id: string) =>
        apiClient.get<ApiResponse<ItemRequest>>(`/requests/${id}`).then((r) => r.data.data),

    create: (dto: CreateItemRequestDto) =>
        apiClient.post<ApiResponse<ItemRequest>>('/requests', dto).then((r) => r.data.data),

    update: (id: string, dto: Partial<CreateItemRequestDto>) =>
        apiClient.put<ApiResponse<ItemRequest>>(`/requests/${id}`, dto).then((r) => r.data.data),

    remove: (id: string) =>
        apiClient.delete(`/requests/${id}`),
};
