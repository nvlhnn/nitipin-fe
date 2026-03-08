/* ──────────────────────────────────────────────────────────
 * Status & type mapping constants.
 *
 * The backend uses canonical status values (paid, credit, etc.)
 * These maps translate them into frontend-friendly display values.
 *
 * Backend status  →  Frontend display key / label
 * ────────────────────────────────────────────────────────── */

/* ── Order Status ── */

export type OrderStatus =
    | "pending"
    | "paid"
    | "purchased"
    | "shipped"
    | "delivered"
    | "completed"
    | "cancelled"
    | "disputed"
    | "refunded";

export type OrderStatusConfig = {
    /** Internal frontend key (used for logic) */
    key: string;
    /** Indonesian display label */
    label: string;
    /** Tailwind color class */
    color: string;
    /** Tailwind bg color class */
    bgColor: string;
    /** Progress step (0-5) for the progress bar */
    progress: number;
};

export const ORDER_STATUS_MAP: Record<OrderStatus, OrderStatusConfig> = {
    pending: {
        key: "pending",
        label: "Menunggu Pembayaran",
        color: "text-muted-foreground",
        bgColor: "bg-muted",
        progress: 0,
    },
    paid: {
        key: "waiting_purchase",
        label: "Menunggu Pembelian",
        color: "text-warning",
        bgColor: "bg-warning/10",
        progress: 1,
    },
    purchased: {
        key: "purchased",
        label: "Sudah Dibeli",
        color: "text-brand",
        bgColor: "bg-brand/10",
        progress: 2,
    },
    shipped: {
        key: "shipped",
        label: "Dikirim",
        color: "text-blue-600",
        bgColor: "bg-blue-500/10",
        progress: 3,
    },
    delivered: {
        key: "delivered",
        label: "Barang Diterima",
        color: "text-emerald-600",
        bgColor: "bg-emerald-500/10",
        progress: 4,
    },
    completed: {
        key: "completed",
        label: "Selesai",
        color: "text-success",
        bgColor: "bg-success/10",
        progress: 5,
    },
    cancelled: {
        key: "cancelled",
        label: "Dibatalkan",
        color: "text-destructive",
        bgColor: "bg-destructive/10",
        progress: -1,
    },
    disputed: {
        key: "disputed",
        label: "Dipersengketakan",
        color: "text-destructive",
        bgColor: "bg-destructive/10",
        progress: -1,
    },
    refunded: {
        key: "refunded",
        label: "Di-refund",
        color: "text-destructive",
        bgColor: "bg-destructive/10",
        progress: -1,
    },
};

export function getOrderStatusConfig(status: string): OrderStatusConfig {
    return (
        ORDER_STATUS_MAP[status as OrderStatus] ??
        ORDER_STATUS_MAP.pending
    );
}

/* ── Order Timeline ── */

export type TimelineStep = {
    step: string;
    label: string;
    desc: string;
    date: string | null;
    done: boolean;
};

/**
 * Timeline step definitions.
 * Each step maps to a timestamp column in the orders table.
 *
 * | Step       | DB Column      |
 * |------------|---------------|
 * | matched    | created_at    |
 * | payment    | paid_at       |
 * | purchased  | purchased_at  |
 * | shipped    | shipped_at    |
 * | delivered  | delivered_at  |
 * | completed  | completed_at  |
 */
export const ORDER_TIMELINE_STEPS = [
    { step: "matched", label: "Request Diterima", descTraveler: "Kamu menerima request ini", descRequester: "Traveler menerima request kamu", tsKey: "created_at" },
    { step: "payment", label: "Pembayaran", descTraveler: "Dana di-hold di escrow Nitipin", descRequester: "Dana di-hold di escrow Nitipin", tsKey: "paid_at" },
    { step: "purchased", label: "Barang Dibeli", descTraveler: "Tandai barang sudah dibeli", descRequester: "Menunggu traveler membeli barang", tsKey: "purchased_at" },
    { step: "shipped", label: "Dikirim", descTraveler: "Kirim barang ke requester", descRequester: "Traveler mengirim barang ke kamu", tsKey: "shipped_at" },
    { step: "delivered", label: "Barang Diterima", descTraveler: "Requester konfirmasi penerimaan", descRequester: "Konfirmasi barang sampai", tsKey: "delivered_at" },
    { step: "completed", label: "Selesai", descTraveler: "Dana di-release ke kamu", descRequester: "Dana di-release ke traveler", tsKey: "completed_at" },
] as const;

/**
 * Build the timeline array from an order object.
 * Pass the order's timestamps and role to get the formatted timeline.
 */
export function buildOrderTimeline(
    timestamps: Record<string, string | null>,
    role: "traveler" | "requester"
): TimelineStep[] {
    return ORDER_TIMELINE_STEPS.map((s) => ({
        step: s.step,
        label: s.label,
        desc: role === "traveler" ? s.descTraveler : s.descRequester,
        date: timestamps[s.tsKey] ?? null,
        done: timestamps[s.tsKey] != null,
    }));
}

/* ── Trip Status ── */

export type TripStatus = "open" | "in_progress" | "completed" | "cancelled";

export type TripStatusConfig = {
    label: string;
    color: string;
    bgColor: string;
};

export const TRIP_STATUS_MAP: Record<TripStatus, TripStatusConfig> = {
    open: { label: "Aktif", color: "text-brand", bgColor: "bg-brand/10" },
    in_progress: { label: "Dalam Perjalanan", color: "text-warning", bgColor: "bg-warning/10" },
    completed: { label: "Selesai", color: "text-success", bgColor: "bg-success/10" },
    cancelled: { label: "Dibatalkan", color: "text-destructive", bgColor: "bg-destructive/10" },
};

export function getTripStatusConfig(status: string): TripStatusConfig {
    return (
        TRIP_STATUS_MAP[status as TripStatus] ??
        TRIP_STATUS_MAP.open
    );
}

/* ── Request Status ── */

export type RequestStatus = "open" | "matched" | "fulfilled" | "completed" | "cancelled" | "expired";

export type RequestStatusConfig = {
    label: string;
    color: string;
    bgColor: string;
};

export const REQUEST_STATUS_MAP: Record<RequestStatus, RequestStatusConfig> = {
    open: { label: "Mencari Traveler", color: "text-brand", bgColor: "bg-brand/10" },
    matched: { label: "Matched", color: "text-success", bgColor: "bg-success/10" },
    fulfilled: { label: "Terpenuhi", color: "text-emerald-600", bgColor: "bg-emerald-500/10" },
    completed: { label: "Selesai", color: "text-emerald-600", bgColor: "bg-emerald-500/10" },
    cancelled: { label: "Dibatalkan", color: "text-destructive", bgColor: "bg-destructive/10" },
    expired: { label: "Kadaluarsa", color: "text-muted-foreground", bgColor: "bg-muted" },
};

export function getRequestStatusConfig(status: string): RequestStatusConfig {
    return (
        REQUEST_STATUS_MAP[status as RequestStatus] ??
        REQUEST_STATUS_MAP.open
    );
}

/* ── Wallet Transaction Types ── */

export type WalletTxType = "credit" | "withdrawal" | "refund";

export type WalletTxConfig = {
    /** Frontend display type (in/out/refund) */
    displayType: "in" | "out" | "refund";
    /** Indonesian label */
    label: string;
    /** Sign prefix for amount display */
    sign: "+" | "-";
};

export const WALLET_TX_MAP: Record<WalletTxType, WalletTxConfig> = {
    credit: {
        displayType: "in",
        label: "Pembayaran diterima",
        sign: "+",
    },
    withdrawal: {
        displayType: "out",
        label: "Penarikan",
        sign: "-",
    },
    refund: {
        displayType: "refund",
        label: "Refund",
        sign: "+",
    },
};

export function getWalletTxConfig(type: string): WalletTxConfig {
    return (
        WALLET_TX_MAP[type as WalletTxType] ??
        WALLET_TX_MAP.credit
    );
}

/* ── Offer Status ── */

export type OfferStatus = "pending" | "accepted" | "rejected" | "expired" | "cancelled";

export const OFFER_STATUS_LABELS: Record<OfferStatus, string> = {
    pending: "Menunggu",
    accepted: "Diterima",
    rejected: "Ditolak",
    expired: "Kadaluarsa",
    cancelled: "Dibatalkan",
};

/* ── Category Display Names ── */

export const CATEGORY_LABELS: Record<string, string> = {
    fashion: "Fashion",
    cosmetics: "Skincare & Beauty",
    electronics: "Elektronik",
    food: "Makanan & Oleh-oleh",
    toys: "Mainan & Figur",
    health: "Kesehatan",
    home: "Rumah & Dapur",
    sports: "Olahraga",
    books: "Buku & Alat Tulis",
    limited: "Limited Edition",
    hobby: "Hobi & Koleksi",
    music: "Musik & Entertainment",
    gaming: "Gaming",
    jewelry: "Aksesoris & Perhiasan",
    other: "Lainnya",
};

export function getCategoryLabel(slug: string): string {
    return CATEGORY_LABELS[slug] ?? slug;
}

