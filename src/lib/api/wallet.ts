import apiClient from './client';
import type { ApiResponse, PaginatedResponse, Wallet, WalletTransaction, WithdrawDto, WalletTransactionQueryDto } from '../types';

export const walletApi = {
    getBalance: () =>
        apiClient.get<ApiResponse<Wallet>>('/wallet').then((r) => r.data.data),

    getTransactions: (query?: WalletTransactionQueryDto) =>
        apiClient.get<PaginatedResponse<WalletTransaction>>('/wallet/transactions', { params: query }).then((r) => r.data),

    withdraw: (dto: WithdrawDto) =>
        apiClient.post<ApiResponse<WalletTransaction>>('/wallet/withdraw', dto).then((r) => r.data.data),
};
