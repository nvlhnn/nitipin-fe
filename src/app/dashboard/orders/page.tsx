"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Package, ArrowRight, ShoppingBag, Navigation, Loader2 } from "lucide-react";
import Link from "next/link";
import { ordersApi } from "@/lib/api/orders";
import { getOrderStatusConfig } from "@/lib/constants/status-maps";
import { useAuthStore } from "@/lib/stores/auth-store";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { Order } from "@/lib/types";
import toast from "react-hot-toast";

type Filter = "all" | "requester" | "traveler";

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<Filter>("all");
  const { user } = useAuthStore();

  useEffect(() => {
    ordersApi.getMine()
      .then((res) => setOrders(res.data))
      .catch((error: unknown) => {
        toast.error(getErrorMessage(error, "Gagal memuat daftar pesanan"));
      })
      .finally(() => setLoading(false));
  }, []);

  const getRole = (order: Order) =>
    order.traveler_id === user?.id ? "traveler" : "requester";

  const filtered =
    filter === "all"
      ? orders
      : orders.filter((o) => getRole(o) === filter);

  const asRequester = orders.filter((o) => getRole(o) === "requester").length;
  const asTraveler = orders.filter((o) => getRole(o) === "traveler").length;

  const formatPrice = (n: number) =>
    new Intl.NumberFormat("id-ID").format(n);

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-brand" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
          Pesanan
        </h1>
        <p className="mt-0.5 text-xs md:text-sm text-muted-foreground">
          Kelola pesanan sebagai traveler maupun requester
        </p>
      </div>

      {/* Filter tabs */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        {([
          { key: "all" as Filter, label: `Semua (${orders.length})`, icon: null },
          { key: "requester" as Filter, label: `Sebagai Requester (${asRequester})`, icon: ShoppingBag },
          { key: "traveler" as Filter, label: `Sebagai Traveler (${asTraveler})`, icon: Navigation },
        ]).map((tab) => (
          <button
            type="button"
            key={tab.key}
            onClick={() => setFilter(tab.key)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
              filter === tab.key
                ? "bg-brand text-white"
                : "bg-muted text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.icon && <tab.icon className="w-3 h-3" />}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Empty state */}
      {orders.length === 0 && (
        <div className="text-center py-16">
          <Package className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">Belum ada pesanan</h3>
          <p className="text-sm text-muted-foreground">
            Pesanan akan muncul ketika offer kamu diterima atau kamu menerima offer.
          </p>
        </div>
      )}

      {/* Order list */}
      <div className="space-y-3">
        {filtered.map((order) => {
          const role = getRole(order);
          const statusConfig = getOrderStatusConfig(order.status);
          const isFinished = order.status === "completed" || order.status === "cancelled" || order.status === "refunded";

          return (
            <Link
              key={order.id}
              href={`/dashboard/orders/${order.id}`}
              className={`block rounded-xl border bg-card overflow-hidden hover:shadow-md transition-all ${
                isFinished
                  ? "border-border opacity-75 hover:opacity-100"
                  : "border-border hover:border-brand/20"
              }`}
            >
              {/* Role banner */}
              <div
                className={`px-3 md:px-4 py-1.5 md:py-2 flex items-center gap-1.5 md:gap-2 text-[10px] md:text-xs font-semibold ${
                  role === "traveler"
                    ? "bg-emerald-500/10 text-emerald-600 border-b border-emerald-500/20"
                    : "bg-sky-500/10 text-sky-600 border-b border-sky-500/20"
                }`}
              >
                {role === "traveler" ? (
                  <>
                    <Navigation className="w-3 h-3 md:w-3.5 md:h-3.5" />
                    Kamu Traveler
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-3 h-3 md:w-3.5 md:h-3.5" />
                    Kamu Requester
                  </>
                )}
              </div>

              {/* Card body */}
              <div className="p-3 md:p-4">
                <div className="flex items-start justify-between gap-2 md:gap-3">
                  <div className="flex items-start gap-2 md:gap-3">
                    <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-muted flex items-center justify-center text-base md:text-lg shrink-0">
                      📦
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-xs md:text-sm">
                        {order.product_name}
                      </h3>
                      <div className="flex items-center gap-1.5 md:gap-2 mt-0.5 text-[10px] md:text-xs text-muted-foreground flex-wrap">
                        <span>#{order.order_number}</span>
                        <span>·</span>
                        <span>x{order.quantity}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 shrink-0">
                    <Badge variant="secondary" className={`text-[9px] md:text-[10px] border-0 ${statusConfig.bgColor} ${statusConfig.color}`}>
                      {statusConfig.label}
                    </Badge>
                    <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="mt-2 md:mt-3 flex items-center justify-between text-[10px] md:text-xs text-muted-foreground">
                  <span className="font-semibold text-foreground">Rp {formatPrice(order.total_amount)}</span>
                  <span>{formatDate(order.created_at)}</span>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
