"use client";

import { useRouter } from "next/navigation";
import { Plane, PlaneTakeoff, ShoppingBag, Eye } from "lucide-react";

const options = [
  {
    icon: PlaneTakeoff,
    title: "Saya Mau Traveling",
    description: "Buka trip dan terima pesanan dari orang lain",
    href: "/dashboard/trips/create",
    color: "brand",
  },
  {
    icon: ShoppingBag,
    title: "Saya Mau Beli Barang",
    description: "Cari traveler atau posting request barang yang diinginkan",
    href: "/dashboard/explore",
    color: "brand-accent",
  },
  {
    icon: Eye,
    title: "Lihat-Lihat Dulu",
    description: "Jelajahi platform dan lihat apa yang tersedia",
    href: "/dashboard",
    color: "muted-foreground",
  },
] as const;

const colorMap = {
  brand: {
    iconBg: "bg-brand/10",
    iconText: "text-brand",
    hoverBorder: "hover:border-brand/40",
  },
  "brand-accent": {
    iconBg: "bg-brand-accent/10",
    iconText: "text-brand-accent",
    hoverBorder: "hover:border-brand-accent/40",
  },
  "muted-foreground": {
    iconBg: "bg-muted",
    iconText: "text-muted-foreground",
    hoverBorder: "hover:border-muted-foreground/40",
  },
} as const;

export default function WelcomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10 justify-center">
          <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center">
            <Plane className="w-5 h-5 text-white -rotate-45" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            Nitipin
          </span>
        </div>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Selamat Datang di Nitipin! 🎉
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Mau mulai dari mana?
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {options.map((opt) => {
            const colors = colorMap[opt.color];
            return (
              <button
                key={opt.title}
                onClick={() => router.push(opt.href)}
                className={`w-full flex items-center gap-4 p-5 rounded-xl border border-border bg-card text-left ${colors.hoverBorder} hover:shadow-md transition-all duration-200 group`}
              >
                <div
                  className={`w-12 h-12 rounded-xl ${colors.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  <opt.icon className={`w-6 h-6 ${colors.iconText}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">
                    {opt.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {opt.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
