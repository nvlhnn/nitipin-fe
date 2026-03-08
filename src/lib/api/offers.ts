import apiClient from './client';
import type { ApiResponse, PaginatedResponse, Offer, CreateOfferDto, OfferQueryDto } from '../types';

export const offersApi = {
    create: (dto: CreateOfferDto) =>
        apiClient.post<ApiResponse<Offer>>('/offers', dto).then((r) => r.data.data),

    getMine: (query?: OfferQueryDto) =>
        apiClient.get<PaginatedResponse<Offer>>('/offers/me', { params: query }).then((r) => r.data),

    getOne: (id: string) =>
        apiClient.get<ApiResponse<Offer>>(`/offers/${id}`).then((r) => r.data.data),

    update: (id: string, dto: { status: string }) =>
        apiClient.put<ApiResponse<Offer>>(`/offers/${id}`, dto).then((r) => r.data.data),

    getByTrip: (tripId: string) =>
        apiClient.get<ApiResponse<Offer[]>>(`/trips/${tripId}/offers`).then((r) => r.data.data),

    getByRequest: (requestId: string) =>
        apiClient.get<ApiResponse<Offer[]>>(`/requests/${requestId}/offers`).then((r) => r.data.data),
};
