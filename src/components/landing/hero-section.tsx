import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Shield,
  Sparkles,
} from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-brand-accent/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />
        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `radial-gradient(circle, #005B96 1px, transparent 1px)`,
            backgroundSize: "32px 32px",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          {/* Badge */}
          <Badge
            variant="secondary"
            className="mb-6 px-4 py-1.5 text-xs font-medium bg-brand-light text-brand border-brand/10 hover:bg-brand-light"
          >
            <Sparkles className="w-3 h-3 mr-1.5" />
            Platform Jastip Baru yang Lebih Aman
          </Badge>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-[1.1]">
            Nitip Beli{" "}
            <span className="text-brand">Tanpa Ribet</span>
          </h1>

          {/* Subheadline */}
          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Mau beli barang dari luar negeri? Temukan traveler yang sedang ke
            sana, atau buka trip kamu dan bantu orang lain belanja. Aman,
            transparan, dan tanpa repot.
          </p>

          {/* CTAs */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/register">
              <Button
                size="lg"
                className="bg-brand hover:bg-brand-dark text-white px-8 h-12 text-base font-semibold shadow-lg shadow-brand/20 hover:shadow-xl hover:shadow-brand/30 transition-all"
              >
                Mulai Sekarang
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
            <a href="#cara-kerja">
              <Button
                variant="outline"
                size="lg"
                className="px-8 h-12 text-base font-semibold"
              >
                Lihat Cara Kerja
              </Button>
            </a>
          </div>

          {/* Trust indicators */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-success" />
              <span>Escrow Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-muted-foreground/40" />
              <span>Traveler Terverifikasi</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full bg-muted-foreground/40" />
              <span>Transaksi Transparan</span>
            </div>
          </div>
        </div>

        {/* Hero visual — Trip cards preview */}
        <div className="mt-16 relative max-w-4xl mx-auto">
          <div className="bg-card rounded-2xl shadow-2xl shadow-brand/10 border border-border/50 p-6 md:p-8">
            {/* Search bar mock */}
            <div className="flex items-center gap-3 p-4 rounded-xl bg-muted/50 border border-border/80">
              <svg
                className="w-5 h-5 text-muted-foreground"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <span className="text-muted-foreground text-sm">
                Cari destinasi... Tokyo, Seoul, Singapore
              </span>
            </div>

            {/* Trip cards grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <TripCard
                flag="🇯🇵"
                city="Tokyo"
                country="Japan"
                date="Mar 15 – 22"
                fee="50.000"
                slots={12}
                maxSlots={20}
                name="Naufal H."
                rating={4.85}
                verified
              />
              <TripCard
                flag="🇰🇷"
                city="Seoul"
                country="South Korea"
                date="Mar 20 – 27"
                fee="40.000"
                slots={5}
                maxSlots={15}
                name="Sari M."
                rating={4.7}
              />
              <TripCard
                flag="🇸🇬"
                city="Singapore"
                country="Singapore"
                date="Apr 01 – 05"
                fee="35.000"
                slots={3}
                maxSlots={10}
                name="Budi P."
                rating={4.92}
                verified
              />
            </div>
          </div>

          {/* Glow effect behind */}
          <div className="absolute -inset-4 -z-10 bg-gradient-to-b from-brand/5 to-transparent rounded-3xl blur-xl" />
        </div>
      </div>
    </section>
  );
}

function TripCard({
  flag,
  city,
  country,
  date,
  fee,
  slots,
  maxSlots,
  name,
  rating,
  verified = false,
}: {
  flag: string;
  city: string;
  country: string;
  date: string;
  fee: string;
  slots: number;
  maxSlots: number;
  name: string;
  rating: number;
  verified?: boolean;
}) {
  const progress = (slots / maxSlots) * 100;

  return (
    <Link
      href="/explore"
      className="block group rounded-xl border border-border/80 bg-card p-4 hover:shadow-lg hover:shadow-brand/5 hover:border-brand/20 transition-all duration-300 cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div>
          <div className="text-2xl">{flag}</div>
          <h3 className="mt-1 font-semibold text-foreground">{city}</h3>
          <p className="text-xs text-muted-foreground">{country}</p>
        </div>
        <Badge
          variant="secondary"
          className="text-[10px] bg-brand-light text-brand border-0"
        >
          Open
        </Badge>
      </div>
      <div className="mt-3 space-y-1.5 text-xs text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <span>📅</span>
          <span>{date}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span>💰</span>
          <span>Rp {fee} / item</span>
        </div>
      </div>
      {/* Capacity bar */}
      <div className="mt-3">
        <div className="flex justify-between text-[10px] text-muted-foreground mb-1">
          <span>
            {slots}/{maxSlots} slot terisi
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full rounded-full bg-brand transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
      {/* Provider */}
      <div className="mt-3 pt-3 border-t border-border/50 flex items-center gap-2">
        <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-[10px] font-semibold text-brand">
          {name.charAt(0)}
        </div>
        <span className="text-xs text-foreground font-medium">{name}</span>
        <span className="text-[10px] text-muted-foreground">⭐ {rating}</span>
        {verified && (
          <span className="text-[10px] text-brand-accent">✓</span>
        )}
      </div>
    </Link>
  );
}
