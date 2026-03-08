"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Bell,
  CheckCircle2,
  DollarSign,
  MessageSquare,
  Package,
  ShoppingBag,
  Star,
  Truck,
  X,
} from "lucide-react";

const NOTIFICATIONS = [
  {
    id: "n1",
    type: "request" as const,
    title: "Request baru dari Cindy Wijaya",
    desc: "Anessa Perfect UV Sunscreen 60ml — Trip Tokyo",
    time: "10 menit lalu",
    read: false,
    href: "/dashboard/trips/1",
  },
  {
    id: "n2",
    type: "payment" as const,
    title: "Pembayaran diterima",
    desc: "Rp 800.000 dari Naufal H. — Gundam RX-78-2",
    time: "2 jam lalu",
    read: false,
    href: "/dashboard/orders/ORD-2503-001",
  },
  {
    id: "n3",
    type: "review" as const,
    title: "Ulasan baru ⭐⭐⭐⭐⭐",
    desc: 'Dewi Anggraini: "Barang sampai dengan ama..."',
    time: "5 jam lalu",
    read: false,
    href: "/profile/naufal-h",
  },
  {
    id: "n4",
    type: "message" as const,
    title: "Pesan baru dari Budi Santoso",
    desc: '"Kak, bisa sekalian..."',
    time: "8 jam lalu",
    read: true,
    href: "/messages",
  },
  {
    id: "n5",
    type: "shipped" as const,
    title: "Barang telah dikirim",
    desc: "Bakpia Pathuk 25 via JNE REG — JNE123456789",
    time: "1 hari lalu",
    read: true,
    href: "/dashboard/orders/ORD-2503-004",
  },
  {
    id: "n6",
    type: "completed" as const,
    title: "Pesanan selesai",
    desc: "iPhone 15 Pro Max — Dana di-release",
    time: "3 hari lalu",
    read: true,
    href: "/dashboard/orders/ORD-2502-005",
  },
];

const ICON_MAP = {
  request: { icon: ShoppingBag, color: "text-brand", bg: "bg-brand/10" },
  payment: { icon: DollarSign, color: "text-success", bg: "bg-success/10" },
  review: { icon: Star, color: "text-amber-500", bg: "bg-amber-500/10" },
  message: { icon: MessageSquare, color: "text-sky-500", bg: "bg-sky-500/10" },
  shipped: { icon: Truck, color: "text-blue-600", bg: "bg-blue-500/10" },
  completed: { icon: CheckCircle2, color: "text-emerald-600", bg: "bg-emerald-500/10" },
};

export function NotificationDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(NOTIFICATIONS);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const markRead = (id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  return (
    <div className="relative">
      {/* Bell trigger */}
      <button
        onClick={() => setOpen(!open)}
        className="relative p-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
      >
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-danger text-[9px] text-white font-bold flex items-center justify-center">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => setOpen(false)}
          />

          {/* Panel */}
          <div className="absolute right-0 top-full mt-2 w-[360px] max-h-[480px] rounded-xl border border-border bg-card shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-foreground">
                  Notifikasi
                </h3>
                {unreadCount > 0 && (
                  <span className="px-1.5 py-0.5 rounded-full bg-danger/10 text-danger text-[10px] font-bold">
                    {unreadCount} baru
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <button
                    onClick={markAllRead}
                    className="text-[10px] text-brand hover:text-brand-dark font-medium px-2 py-1 rounded-md hover:bg-brand/5 transition-colors"
                  >
                    Tandai semua dibaca
                  </button>
                )}
                <button
                  onClick={() => setOpen(false)}
                  className="p-1 rounded-md hover:bg-muted transition-colors"
                >
                  <X className="w-3.5 h-3.5 text-muted-foreground" />
                </button>
              </div>
            </div>

            {/* List */}
            <div className="overflow-y-auto max-h-[380px]">
              {notifications.map((notif) => {
                const iconCfg = ICON_MAP[notif.type];
                const Icon = iconCfg.icon;
                return (
                  <Link
                    key={notif.id}
                    href={notif.href}
                    onClick={() => {
                      markRead(notif.id);
                      setOpen(false);
                    }}
                    className={`flex items-start gap-3 px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border/50 last:border-0 ${
                      !notif.read ? "bg-brand/[0.02]" : ""
                    }`}
                  >
                    {/* Icon */}
                    <div
                      className={`w-8 h-8 rounded-lg ${iconCfg.bg} flex items-center justify-center shrink-0 mt-0.5`}
                    >
                      <Icon className={`w-3.5 h-3.5 ${iconCfg.color}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <p
                        className={`text-xs leading-snug ${
                          !notif.read
                            ? "font-semibold text-foreground"
                            : "font-medium text-foreground/80"
                        }`}
                      >
                        {notif.title}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 truncate">
                        {notif.desc}
                      </p>
                      <p className="text-[9px] text-muted-foreground/60 mt-1">
                        {notif.time}
                      </p>
                    </div>

                    {/* Unread dot */}
                    {!notif.read && (
                      <div className="w-2 h-2 rounded-full bg-brand shrink-0 mt-2" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* Footer */}
            <div className="border-t border-border px-4 py-2.5">
              <Link
                href="/dashboard/settings"
                onClick={() => setOpen(false)}
                className="text-[11px] text-brand hover:text-brand-dark font-medium transition-colors"
              >
                Lihat Semua Notifikasi →
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
