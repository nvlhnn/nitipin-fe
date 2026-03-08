import apiClient from "./client";
import type { ApiResponse, PaginatedResponse, ChatMessage, SendMessageDto } from "../types";

export const messagesApi = {
  getOrderMessages: (orderId: string, page = 1, per_page = 50) =>
    apiClient
      .get<PaginatedResponse<ChatMessage>>(`/orders/${orderId}/messages`, { params: { page, per_page } })
      .then((r) => r.data),

  sendOrderMessage: (orderId: string, dto: SendMessageDto) =>
    apiClient.post<ApiResponse<ChatMessage>>(`/orders/${orderId}/messages`, dto).then((r) => r.data.data),

  markOrderMessagesRead: (orderId: string) =>
    apiClient.put(`/orders/${orderId}/messages/read`),

  getOfferMessages: (offerId: string, page = 1, per_page = 50) =>
    apiClient
      .get<PaginatedResponse<ChatMessage>>(`/offers/${offerId}/messages`, { params: { page, per_page } })
      .then((r) => r.data),

  sendOfferMessage: (offerId: string, dto: SendMessageDto) =>
    apiClient.post<ApiResponse<ChatMessage>>(`/offers/${offerId}/messages`, dto).then((r) => r.data.data),
};
