import apiClient from './client';
import type { ApiResponse, PaginatedResponse, Trip, CreateTripDto, TripQueryDto } from '../types';

export const tripsApi = {
    getAll: (query?: TripQueryDto) =>
        apiClient.get<PaginatedResponse<Trip>>('/trips', { params: query }).then((r) => r.data),

    getMine: (status?: string, page?: number, per_page?: number) =>
        apiClient.get<PaginatedResponse<Trip>>('/trips/me', { params: { status, page, per_page } }).then((r) => r.data),

    getOne: (id: string) =>
        apiClient.get<ApiResponse<Trip>>(`/trips/${id}`).then((r) => r.data.data),

    create: (dto: CreateTripDto) =>
        apiClient.post<ApiResponse<Trip>>('/trips', dto).then((r) => r.data.data),

    update: (id: string, dto: Partial<CreateTripDto>) =>
        apiClient.put<ApiResponse<Trip>>(`/trips/${id}`, dto).then((r) => r.data.data),

    updateStatus: (id: string, status: string) =>
        apiClient.put<ApiResponse<Trip>>(`/trips/${id}/status`, { status }).then((r) => r.data.data),

    remove: (id: string) =>
        apiClient.delete(`/trips/${id}`),
};
