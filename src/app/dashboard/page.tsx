"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Wallet,
  Navigation,
  Package,
  ShoppingBag,
  Plus,
  ArrowRight,
  Plane,
  Calendar,
  Search,
  TrendingUp,
  Loader2,
} from "lucide-react";
import { useAuthStore } from "@/lib/stores/auth-store";
import { tripsApi } from "@/lib/api/trips";
import { ordersApi } from "@/lib/api/orders";
import { requestsApi } from "@/lib/api/requests";
import { walletApi } from "@/lib/api/wallet";
import { getOrderStatusConfig } from "@/lib/constants/status-maps";
import type { Trip, Order, ItemRequest } from "@/lib/types";

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [walletBalance, setWalletBalance] = useState(0);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [requests, setRequests] = useState<ItemRequest[]>([]);

  useEffect(() => {
    Promise.all([
      walletApi.getBalance().catch(() => ({ balance: 0 })),
      tripsApi.getMine().catch(() => ({ data: [] })),
      ordersApi.getMine().catch(() => ({ data: [] })),
      requestsApi.getMine().catch(() => ({ data: [] })),
    ]).then(([w, t, o, r]) => {
      setWalletBalance((w as { balance: number }).balance ?? 0);
      setTrips(t.data);
      setOrders(o.data);
      setRequests(r.data);
      setLoading(false);
    });
  }, []);

  const formatPrice = (n: number) =>
    new Intl.NumberFormat("id-ID").format(n);

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  const activeTrips = trips.filter((t) => t.status === "open" || t.status === "in_progress");
  const activeOrders = orders.filter((o) => !["completed", "cancelled", "refunded"].includes(o.status));
  const activeRequests = requests.filter((r) => r.status === "open" || r.status === "matched");

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-brand" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Welcome */}
      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
          Halo, {user?.name?.split(" ")[0] || "User"} 👋
        </h1>
        <p className="mt-0.5 text-xs md:text-sm text-muted-foreground">
          Selamat datang di dashboard Nitipin
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 mb-6">
        <Link
          href="/dashboard/wallet"
          className="rounded-xl border border-border bg-card p-3 md:p-4 hover:shadow-md hover:border-brand/20 transition-all"
        >
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Wallet className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Saldo Wallet
          </div>
          <p className="mt-1 text-sm md:text-lg font-bold text-brand tracking-tight">
            Rp {formatPrice(walletBalance)}
          </p>
        </Link>
        <Link
          href="/dashboard/trips"
          className="rounded-xl border border-border bg-card p-3 md:p-4 hover:shadow-md hover:border-brand/20 transition-all"
        >
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Navigation className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Trip Aktif
          </div>
          <p className="mt-1 text-sm md:text-lg font-bold text-foreground">
            {activeTrips.length}
          </p>
        </Link>
        <Link
          href="/dashboard/orders"
          className="rounded-xl border border-border bg-card p-3 md:p-4 hover:shadow-md hover:border-brand/20 transition-all"
        >
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Package className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Pesanan Aktif
          </div>
          <p className="mt-1 text-sm md:text-lg font-bold text-foreground">
            {activeOrders.length}
          </p>
        </Link>
        <Link
          href="/dashboard/requests"
          className="rounded-xl border border-border bg-card p-3 md:p-4 hover:shadow-md hover:border-brand/20 transition-all"
        >
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <ShoppingBag className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Request Aktif
          </div>
          <p className="mt-1 text-sm md:text-lg font-bold text-foreground">
            {activeRequests.length}
          </p>
        </Link>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3 mb-8">
        {[
          { label: "Buat Trip", href: "/dashboard/trips/create", icon: Plus, iconBg: "bg-brand/10 text-brand" },
          { label: "Post Request", href: "/dashboard/requests/create", icon: ShoppingBag, iconBg: "bg-success/10 text-success" },
          { label: "Tarik Dana", href: "/dashboard/wallet", icon: TrendingUp, iconBg: "bg-warning/10 text-warning" },
          { label: "Explore", href: "/explore", icon: Search, iconBg: "bg-blue-500/10 text-blue-600" },
        ].map((action) => (
          <Link
            key={action.label}
            href={action.href}
            className="flex items-center gap-2.5 rounded-xl border border-border bg-card p-3 md:p-4 hover:shadow-md hover:border-brand/20 transition-all"
          >
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${action.iconBg}`}>
              <action.icon className="w-4 h-4" />
            </div>
            <span className="text-xs md:text-sm font-medium text-foreground">{action.label}</span>
          </Link>
        ))}
      </div>

      {/* Active Orders */}
      {activeOrders.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
              Pesanan Aktif ({activeOrders.length})
            </h2>
            <Link href="/dashboard/orders">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                Lihat Semua
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-2">
            {activeOrders.slice(0, 3).map((order) => {
              const statusConfig = getOrderStatusConfig(order.status);
              return (
                <Link
                  key={order.id}
                  href={`/dashboard/orders/${order.id}`}
                  className="flex items-center gap-3 p-3 md:p-4 rounded-xl border border-border bg-card hover:shadow-md hover:border-brand/20 transition-all"
                >
                  <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center text-base shrink-0">
                    📦
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xs md:text-sm font-semibold text-foreground truncate">
                      {order.product_name}
                    </h3>
                    <p className="text-[10px] md:text-xs text-muted-foreground mt-0.5">
                      #{order.order_number} · Rp {formatPrice(order.total_amount)}
                    </p>
                  </div>
                  <Badge variant="secondary" className={`text-[9px] border-0 ${statusConfig.bgColor} ${statusConfig.color}`}>
                    {statusConfig.label}
                  </Badge>
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {/* Upcoming Trips */}
      {activeTrips.length > 0 && (
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-foreground flex items-center gap-2">
              <Plane className="w-4 h-4 text-brand" />
              Trip Mendatang ({activeTrips.length})
            </h2>
            <Link href="/dashboard/trips">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">
                Lihat Semua
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="space-y-2">
            {activeTrips.slice(0, 3).map((trip) => (
              <Link
                key={trip.id}
                href={`/dashboard/trips/${trip.id}`}
                className="flex items-center gap-3 p-3 md:p-4 rounded-xl border border-border bg-card hover:shadow-md hover:border-brand/20 transition-all"
              >
                <span className="text-xl shrink-0">
                  {trip.trip_type === "domestic" ? "🏠" : "✈️"}
                </span>
                <div className="flex-1 min-w-0">
                  <h3 className="text-xs md:text-sm font-semibold text-foreground truncate">
                    {trip.destination_city}, {trip.destination_country}
                  </h3>
                  <div className="flex items-center gap-1 text-[10px] md:text-xs text-muted-foreground mt-0.5">
                    <Calendar className="w-2.5 h-2.5" />
                    {formatDate(trip.departure_date)} – {formatDate(trip.return_date)}
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Empty state if nothing */}
      {activeTrips.length === 0 && activeOrders.length === 0 && activeRequests.length === 0 && (
        <div className="text-center py-12">
          <Plane className="w-12 h-12 text-muted-foreground mx-auto mb-4 -rotate-45" />
          <h3 className="font-semibold text-foreground mb-1">Belum ada aktivitas</h3>
          <p className="text-sm text-muted-foreground mb-6">
            Mulai dengan membuat trip atau posting request pertamamu!
          </p>
          <div className="flex items-center justify-center gap-3">
            <Link href="/dashboard/trips/create">
              <Button className="bg-brand hover:bg-brand-dark text-white">
                <Plus className="w-4 h-4 mr-1" />
                Buat Trip
              </Button>
            </Link>
            <Link href="/dashboard/requests/create">
              <Button variant="outline">
                <ShoppingBag className="w-4 h-4 mr-1" />
                Post Request
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
