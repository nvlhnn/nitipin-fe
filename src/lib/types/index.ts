/* ──────────────────────────────────────────────────────────
 * Shared TypeScript types that mirror backend entities & DTOs.
 * ────────────────────────────────────────────────────────── */

// ── Generic API response wrappers ──

export interface ApiResponse<T> {
    success: boolean;
    data: T;
}

export interface PaginationMeta {
    page: number;
    per_page: number;
    total: number;
    total_pages: number;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    meta: PaginationMeta;
}

// ── User ──

export interface User {
    id: string;
    email: string;
    name: string;
    username: string | null;
    bio: string | null;
    phone: string | null;
    city: string | null;
    address: string | null;
    postal_code: string | null;
    avatar_url: string | null;
    traveler_rating: number;
    traveler_review_count: number;
    traveler_trip_count: number;
    traveler_order_count: number;
    requester_rating: number;
    requester_review_count: number;
    requester_order_count: number;
    is_verified: boolean;
    verified_at: string | null;
    created_at: string;
    updated_at: string;
}

// ── Auth ──

export interface AuthResponse {
    user: User;
    token: string;
    refresh_token: string;
    is_new_user?: boolean;
}

export interface RegisterDto {
    email: string;
    password: string;
    name: string;
    username?: string;
}

export interface LoginDto {
    email: string;
    password: string;
}

// ── Enums (mirror backend) ──

export type TripType = 'international' | 'domestic';
export type TripStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
export type RequestStatus = 'open' | 'matched' | 'fulfilled' | 'completed' | 'cancelled' | 'expired';
export type OfferStatus = 'pending' | 'accepted' | 'rejected' | 'cancelled' | 'expired';
export type OrderStatus = 'pending' | 'paid' | 'purchased' | 'shipped' | 'delivered' | 'completed' | 'cancelled' | 'disputed' | 'refunded';
export type TransactionType = 'credit' | 'withdrawal' | 'refund';
export type WithdrawalStatus = 'pending' | 'processing' | 'completed' | 'failed';
export type MessageType = 'text' | 'image' | 'system';

// ── Trip ──

export interface Trip {
    id: string;
    user_id: string;
    trip_type: TripType;
    origin_city: string | null;
    destination_country: string;
    destination_city: string;
    departure_date: string;
    return_date: string;
    categories: string[];
    fee_per_item: number;
    max_items: number | null;
    description: string | null;
    cover_image_url: string | null;
    status: TripStatus;
    accepted_items: number;
    created_at: string;
    updated_at: string;
    user?: User;
}

export interface CreateTripDto {
    trip_type: TripType;
    origin_city?: string;
    destination_country: string;
    destination_city: string;
    departure_date: string;
    return_date: string;
    categories: string[];
    fee_per_item: number;
    max_items?: number;
    description?: string;
    cover_image_url?: string;
}

export interface TripQueryDto {
    country?: string;
    city?: string;
    trip_type?: TripType;
    category?: string;
    departure_from?: string;
    departure_to?: string;
    fee_max?: number;
    status?: TripStatus;
    sort?: 'departure_date' | 'fee_asc' | 'fee_desc' | 'rating' | 'newest';
    q?: string;
    page?: number;
    per_page?: number;
}

// ── Item Request ──

export interface ItemRequest {
    id: string;
    user_id: string;
    product_name: string;
    product_url: string | null;
    product_image_url: string | null;
    notes: string | null;
    destination_country: string;
    destination_city: string | null;
    max_budget: number;
    quantity: number;
    category: string;
    deadline: string | null;
    status: RequestStatus;
    created_at: string;
    updated_at: string;
    user?: User;
}

export interface CreateItemRequestDto {
    product_name: string;
    product_url?: string;
    product_image_url?: string;
    notes?: string;
    destination_country: string;
    destination_city?: string;
    max_budget: number;
    quantity?: number;
    category: string;
    deadline?: string;
}

export interface ItemRequestQueryDto {
    country?: string;
    city?: string;
    category?: string;
    budget_max?: number;
    status?: RequestStatus;
    sort?: 'newest' | 'deadline' | 'budget_desc';
    q?: string;
    page?: number;
    per_page?: number;
}

// ── Offer ──

export interface Offer {
    id: string;
    trip_id: string | null;
    item_request_id: string | null;
    from_user_id: string;
    to_user_id: string;
    product_name: string;
    product_url: string | null;
    product_image_url: string | null;
    product_notes: string | null;
    quantity: number;
    proposed_price: number;
    message: string | null;
    status: OfferStatus;
    created_at: string;
    updated_at: string;
    trip?: Trip | null;
    item_request?: ItemRequest | null;
    from_user?: User;
    to_user?: User;
}

export interface CreateOfferDto {
    trip_id?: string;
    item_request_id?: string;
    product_name: string;
    product_url?: string;
    product_image_url?: string;
    product_notes?: string;
    quantity?: number;
    proposed_price: number;
    message?: string;
}

export interface OfferQueryDto {
    status?: OfferStatus;
    role?: 'sent' | 'received';
    page?: number;
    per_page?: number;
}

// ── Order ──

export interface Order {
    id: string;
    order_number: string;
    offer_id: string;
    trip_id: string | null;
    item_request_id: string | null;
    traveler_id: string;
    requester_id: string;
    product_name: string;
    product_url: string | null;
    product_image_url: string | null;
    product_notes: string | null;
    quantity: number;
    agreed_price: number;
    service_fee: number;
    platform_fee: number;
    total_amount: number;
    status: OrderStatus;
    proof_image_urls: string[];
    receipt_image_url: string | null;
    shipping_courier: string | null;
    tracking_number: string | null;
    shipping_notes: string | null;
    payment_id: string | null;
    payment_method: string | null;
    paid_at: string | null;
    released_at: string | null;
    purchased_at: string | null;
    shipped_at: string | null;
    delivered_at: string | null;
    completed_at: string | null;
    cancelled_at: string | null;
    auto_confirm_at: string | null;
    created_at: string;
    updated_at: string;
    offer?: Offer;
    trip?: Trip | null;
    item_request?: ItemRequest | null;
    traveler?: User;
    requester?: User;
}

export interface OrderQueryDto {
    status?: OrderStatus;
    role?: 'traveler' | 'requester';
    page?: number;
    per_page?: number;
}

export interface UpdateOrderStatusDto {
    status: OrderStatus;
    proof_image_urls?: string[];
    receipt_image_url?: string;
    shipping_courier?: string;
    tracking_number?: string;
    shipping_notes?: string;
}

// ── Message ──

export interface ChatMessage {
    id: string;
    order_id: string | null;
    offer_id: string | null;
    sender_id: string;
    content: string | null;
    image_url: string | null;
    message_type: MessageType;
    is_read: boolean;
    created_at: string;
    sender?: User;
}

export interface SendMessageDto {
    content?: string;
    image_url?: string;
}

// ── Wallet ──

export interface Wallet {
    id: string;
    user_id: string;
    balance: number;
}

export interface WalletTransaction {
    id: string;
    wallet_id: string;
    type: TransactionType;
    amount: number;
    description: string | null;
    reference_id: string | null;
    reference_type: string | null;
    status: WithdrawalStatus;
    created_at: string;
}

export interface WithdrawDto {
    amount: number;
    bank_name: string;
    account_number: string;
    account_holder: string;
}

export interface WalletTransactionQueryDto {
    type?: TransactionType;
    page?: number;
    per_page?: number;
}

// ── Notification ──

export interface Notification {
    id: string;
    user_id: string;
    type: string;
    title: string;
    message: string;
    data: Record<string, unknown> | null;
    is_read: boolean;
    created_at: string;
}
