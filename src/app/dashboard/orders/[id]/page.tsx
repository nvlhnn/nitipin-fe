"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  MessageSquare,
  Navigation,
  Package,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
  Wallet,
  XCircle,
  Loader2,
  Camera,
  Upload,
  type LucideIcon,
} from "lucide-react";
import { ordersApi } from "@/lib/api/orders";
import { getOrderStatusConfig, buildOrderTimeline } from "@/lib/constants/status-maps";
import { useAuthStore } from "@/lib/stores/auth-store";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { Order, OrderStatus } from "@/lib/types";
import toast from "react-hot-toast";

const STEP_ICONS: Record<string, LucideIcon> = {
  matched: CheckCircle2,
  payment: Wallet,
  purchased: ShoppingBag,
  shipped: Truck,
  delivered: Package,
  completed: Star,
};

export default function OrderDetailPage() {
  const params = useParams();
  const orderId = params.id as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthStore();

  useEffect(() => {
    ordersApi.getOne(orderId)
      .then((o) => setOrder(o))
      .catch((error: unknown) => {
        toast.error(getErrorMessage(error, "Gagal memuat detail pesanan"));
      })
      .finally(() => setLoading(false));
  }, [orderId]);

  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });
  const formatDateTime = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });

  const handleStatusUpdate = async (status: OrderStatus) => {
    try {
      const updated = await ordersApi.updateStatus(orderId, { status });
      setOrder(updated);
      toast.success("Status diperbarui!");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Gagal memperbarui status"));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-brand" />
      </div>
    );
  }

  if (!order) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-muted-foreground">Pesanan tidak ditemukan</p>
        <Link href="/dashboard/orders">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-1" /> Kembali
          </Button>
        </Link>
      </div>
    );
  }

  const statusCfg = getOrderStatusConfig(order.status);
  const isTraveler = order.traveler_id === user?.id;
  const otherPerson = isTraveler ? order.requester : order.traveler;

  // Build timeline from order timestamps
  const timestamps: Record<string, string | null> = {
    created_at: order.created_at,
    paid_at: order.paid_at,
    purchased_at: order.purchased_at,
    shipped_at: order.shipped_at,
    delivered_at: order.delivered_at,
    completed_at: order.completed_at,
  };
  const timeline = buildOrderTimeline(timestamps, isTraveler ? "traveler" : "requester");
  const currentStepIdx = timeline.filter((t) => t.done).length - 1;

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back */}
      <Link
        href="/dashboard/orders"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Pesanan
      </Link>

      {/* Order Header */}
      <div className="rounded-xl border border-border bg-card overflow-hidden mb-6">
        {/* Role banner */}
        <div
          className={`px-4 md:px-5 py-2 flex items-center justify-between text-xs font-semibold ${
            isTraveler
              ? "bg-emerald-500/10 text-emerald-600 border-b border-emerald-500/20"
              : "bg-sky-500/10 text-sky-600 border-b border-sky-500/20"
          }`}
        >
          <div className="flex items-center gap-1.5">
            {isTraveler ? (
              <>
                <Navigation className="w-3.5 h-3.5" />
                Kamu sebagai Traveler
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                Kamu sebagai Requester
              </>
            )}
          </div>
          <button
            type="button"
            className="flex items-center gap-1 text-[10px] text-muted-foreground hover:text-foreground transition-colors"
            onClick={() => {
              navigator.clipboard.writeText(order.order_number);
              toast.success("Order number disalin");
            }}
          >
            <Copy className="w-3 h-3" />
            {order.order_number}
          </button>
        </div>

        {/* Item info */}
        <div className="p-4 md:p-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-muted flex items-center justify-center text-2xl md:text-3xl shrink-0">
              📦
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-base md:text-lg font-bold text-foreground">
                    {order.product_name}
                  </h1>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground flex-wrap">
                    <span>x{order.quantity}</span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={`text-[10px] md:text-xs border-0 shrink-0 ${statusCfg.color} ${statusCfg.bgColor}`}
                >
                  {statusCfg.label}
                </Badge>
              </div>

              {order.product_notes && (
                <p className="mt-2 text-xs text-muted-foreground italic bg-muted/50 rounded-lg px-3 py-2">
                  &ldquo;{order.product_notes}&rdquo;
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main content: 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Timeline + Actions */}
        <div className="lg:col-span-2 space-y-6">
          {/* Timeline */}
          <div className="rounded-xl border border-border bg-card p-4 md:p-5">
            <h2 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
              <Clock className="w-4 h-4 text-muted-foreground" />
              Status Pesanan
            </h2>

            <div className="space-y-0">
              {timeline.map((step, idx) => {
                const StepIcon = STEP_ICONS[step.step] || CheckCircle2;
                const isActive = idx === currentStepIdx + 1;
                const isDone = step.done;
                const isLast = idx === timeline.length - 1;

                return (
                  <div key={step.step} className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                          isDone
                            ? "bg-brand text-white"
                            : isActive
                            ? "bg-brand/10 text-brand ring-2 ring-brand/30"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        <StepIcon className="w-3.5 h-3.5" />
                      </div>
                      {!isLast && (
                        <div className={`w-0.5 flex-1 min-h-[32px] ${isDone ? "bg-brand" : "bg-muted"}`} />
                      )}
                    </div>

                    <div className={`pb-5 ${isLast ? "pb-0" : ""}`}>
                      <p className={`text-sm font-medium ${isDone || isActive ? "text-foreground" : "text-muted-foreground"}`}>
                        {step.label}
                      </p>
                      <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5">
                        {step.desc}
                      </p>
                      {step.date && (
                        <p className="text-[10px] text-muted-foreground/60 mt-0.5 flex items-center gap-1">
                          <Calendar className="w-2.5 h-2.5" />
                          {formatDateTime(step.date)}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tracking info (if shipped) */}
          {order.tracking_number && (
            <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-4">
              <div className="flex items-start gap-3">
                <Truck className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground">Info Pengiriman</p>
                  <div className="mt-2 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="font-medium text-foreground">{order.shipping_courier}</span>
                    <span>·</span>
                    <span className="font-mono">{order.tracking_number}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Action: Traveler marks purchased */}
          {order.status === "paid" && isTraveler && (
            <div className="rounded-xl border border-brand/20 bg-brand/5 p-4 md:p-5">
              <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Camera className="w-4 h-4 text-brand" />
                Tandai Barang Sudah Dibeli
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Klik tombol di bawah setelah barang sudah dibeli.
              </p>
              <Button
                className="w-full bg-brand hover:bg-brand-dark text-white text-xs h-9"
                onClick={() => handleStatusUpdate("purchased")}
              >
                <ShoppingBag className="w-3.5 h-3.5 mr-1.5" />
                Tandai Sudah Dibeli
              </Button>
            </div>
          )}

          {/* Action: Requester confirms delivery */}
          {order.status === "shipped" && !isTraveler && (
            <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4 md:p-5">
              <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                <Package className="w-4 h-4 text-emerald-600" />
                Barang Sudah Sampai?
              </h3>
              <p className="text-xs text-muted-foreground mb-3">
                Konfirmasi penerimaan barang. Setelah dikonfirmasi, dana akan di-release ke traveler setelah masa garansi 3 hari.
              </p>
              <Button
                className="w-full bg-success hover:bg-emerald-600 text-white text-xs h-9"
                onClick={() => handleStatusUpdate("delivered")}
              >
                <CheckCircle2 className="w-3.5 h-3.5 mr-1.5" />
                Konfirmasi Barang Diterima
              </Button>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Other person */}
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[10px] text-muted-foreground mb-2 uppercase tracking-wider font-medium">
              {isTraveler ? "Requester" : "Traveler"}
            </p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-sm font-bold text-brand">
                {otherPerson?.name?.[0] || "?"}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {otherPerson?.name || "Unknown"}
                  </p>
                  {otherPerson?.is_verified && (
                    <CheckCircle2 className="w-3 h-3 text-brand shrink-0" />
                  )}
                </div>
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <Link href={`/messages?orderId=${order.id}`} className="flex-1">
                <Button variant="outline" size="sm" className="w-full text-xs h-8">
                  <MessageSquare className="w-3 h-3 mr-1" />
                  Chat
                </Button>
              </Link>
              {otherPerson?.username && (
                <Link href={`/profile/${otherPerson.username}`}>
                  <Button variant="ghost" size="sm" className="text-xs h-8">
                    Profil
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Payment breakdown */}
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-wider font-medium">
              Rincian Pembayaran
            </p>
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Harga Barang</span>
                <span className="text-foreground">Rp {formatPrice(order.agreed_price)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Service Fee</span>
                <span className="text-foreground">Rp {formatPrice(order.service_fee)}</span>
              </div>
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">Total</span>
                <span className="font-bold text-foreground">Rp {formatPrice(order.total_amount)}</span>
              </div>
            </div>
            {order.paid_at && (
              <div className="mt-3 pt-3 border-t border-border">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                  <span>Dibayar</span>
                  <span>{formatDateTime(order.paid_at)}</span>
                </div>
              </div>
            )}
          </div>

          {/* Escrow trust banner */}
          <div className="rounded-xl border border-brand/20 bg-brand/5 p-3.5">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-foreground">Dana Dilindungi Escrow</p>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-relaxed">
                  Dana tidak akan di-release ke traveler sampai barang diterima + masa garansi 3 hari selesai.
                </p>
              </div>
            </div>
          </div>

          {/* Help */}
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-wider font-medium">
              Butuh Bantuan?
            </p>
            <div className="space-y-2">
              <Button variant="outline" size="sm" className="w-full text-xs h-8 justify-start">
                <MessageSquare className="w-3 h-3 mr-2" />
                Hubungi Support
              </Button>
              {!["completed", "refunded", "cancelled"].includes(order.status) && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs h-8 justify-start text-destructive hover:text-destructive hover:bg-destructive/5"
                >
                  <XCircle className="w-3 h-3 mr-2" />
                  Ajukan Pembatalan
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
