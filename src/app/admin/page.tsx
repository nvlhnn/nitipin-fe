import {
  Users,
  AlertTriangle,
  Package,
  Wallet,
  TrendingUp,
  TrendingDown,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

const stats = [
  {
    label: "Total Users",
    value: "—",
    change: null,
    icon: Users,
    href: "/admin/users",
    color: "brand",
  },
  {
    label: "Active Orders",
    value: "—",
    change: null,
    icon: Package,
    href: "/admin/orders",
    color: "brand-accent",
  },
  {
    label: "Open Disputes",
    value: "—",
    change: null,
    icon: AlertTriangle,
    href: "/admin/disputes",
    color: "warning",
  },
  {
    label: "Revenue (Escrow)",
    value: "—",
    change: null,
    icon: Wallet,
    href: "/admin/transactions",
    color: "success",
  },
];

const colorMap: Record<string, { bg: string; text: string }> = {
  brand: { bg: "bg-brand/10", text: "text-brand" },
  "brand-accent": { bg: "bg-brand-accent/10", text: "text-brand-accent" },
  warning: { bg: "bg-warning/10", text: "text-warning" },
  success: { bg: "bg-success/10", text: "text-success" },
};

export default function AdminOverviewPage() {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Admin Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Ringkasan platform Nitipin — data real-time dari server
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat) => {
          const colors = colorMap[stat.color];
          return (
            <Link
              key={stat.label}
              href={stat.href}
              className="rounded-xl border border-border bg-card p-5 hover:shadow-md hover:border-brand/20 transition-all group"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}
                >
                  <stat.icon className={`w-5 h-5 ${colors.text}`} />
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <p className="mt-3 text-2xl font-bold text-foreground tracking-tight">
                {stat.value}
              </p>
              <p className="mt-0.5 text-xs text-muted-foreground">
                {stat.label}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent disputes */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning" />
              Dispute Terbaru
            </h2>
            <Link
              href="/admin/disputes"
              className="text-xs text-brand hover:text-brand-dark font-medium"
            >
              Lihat Semua →
            </Link>
          </div>
          <div className="rounded-xl border border-dashed border-border bg-muted/20 p-10 text-center">
            <AlertTriangle className="w-8 h-8 text-muted-foreground/30 mx-auto" />
            <p className="mt-2 text-sm text-muted-foreground">
              Belum ada dispute
            </p>
          </div>
        </div>

        {/* Recent users */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-foreground flex items-center gap-2">
              <Users className="w-4 h-4 text-brand" />
              User Baru
            </h2>
            <Link
              href="/admin/users"
              className="text-xs text-brand hover:text-brand-dark font-medium"
            >
              Lihat Semua →
            </Link>
          </div>
          <div className="rounded-xl border border-dashed border-border bg-muted/20 p-10 text-center">
            <Users className="w-8 h-8 text-muted-foreground/30 mx-auto" />
            <p className="mt-2 text-sm text-muted-foreground">
              Belum ada user terdaftar
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
