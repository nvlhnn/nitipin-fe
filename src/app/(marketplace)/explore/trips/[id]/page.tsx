"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  MapPin,
  Package,
  Star,
  Shield,
  Clock,
  MessageCircle,
  Share2,
  Heart,
  ChevronRight,
  CheckCircle2,
  Globe,
  Home,
  Loader2,
} from "lucide-react";
import { tripsApi } from "@/lib/api/trips";
import { getCategoryLabel } from "@/lib/constants/status-maps";
import type { Trip } from "@/lib/types";

export default function TripDetailPage() {
  const params = useParams();
  const tripId = params.id as string;
  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);

  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });

  useEffect(() => {
    tripsApi
      .getOne(tripId)
      .then((t) => setTrip(t))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [tripId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 min-h-[65vh]">
        <Loader2 className="w-6 h-6 animate-spin text-brand" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center min-h-[65vh] flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto">
          <Package className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-foreground">
          Trip tidak ditemukan
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Trip yang kamu cari mungkin sudah tidak tersedia
        </p>
        <Link href="/explore">
          <Button className="mt-6 bg-brand hover:bg-brand-dark text-white">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali ke Explore
          </Button>
        </Link>
      </div>
    );
  }

  const slotsLeft = trip.max_items ? trip.max_items - trip.accepted_items : null;
  const fillPercentage = trip.max_items
    ? (trip.accepted_items / trip.max_items) * 100
    : 0;
  const provider = trip.user;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-muted-foreground mb-6">
        <Link href="/explore" className="hover:text-foreground transition-colors">
          Explore
        </Link>
        <ChevronRight className="w-3 h-3" />
        <Link href="/explore" className="hover:text-foreground transition-colors">
          {trip.trip_type === "international" ? "Internasional" : "Domestik"}
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-foreground font-medium">
          {trip.destination_city}, {trip.destination_country}
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Hero card */}
          <div className="rounded-2xl border border-border bg-card overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-brand via-brand-accent to-brand" />
            <div className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-brand/5 border border-brand/10 flex items-center justify-center text-3xl shrink-0">
                    {trip.trip_type === "domestic" ? "🏠" : "✈️"}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h1 className="text-xl font-bold text-foreground">
                        {trip.destination_city}
                      </h1>
                      <Badge variant="secondary" className="text-[10px] bg-brand-light text-brand border-0">
                        {trip.status === "open" ? "Open" : trip.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {trip.origin_city
                        ? `${trip.origin_city} → ${trip.destination_city}`
                        : trip.destination_country}
                    </p>
                    <div className="flex items-center gap-1 mt-1">
                      {trip.trip_type === "international" ? (
                        <Globe className="w-3 h-3 text-brand" />
                      ) : (
                        <Home className="w-3 h-3 text-brand" />
                      )}
                      <span className="text-xs text-brand font-medium">
                        {trip.trip_type === "international"
                          ? "Trip Internasional"
                          : "Trip Domestik"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 transition-colors">
                    <Heart className="w-4 h-4 text-muted-foreground" />
                  </button>
                  <button className="w-9 h-9 rounded-lg border border-border flex items-center justify-center hover:bg-muted/50 transition-colors">
                    <Share2 className="w-4 h-4 text-muted-foreground" />
                  </button>
                </div>
              </div>

              {/* Stats grid */}
              <div className="mt-6 grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div className="rounded-xl bg-muted/30 border border-border/50 p-3 text-center">
                  <Calendar className="w-4 h-4 text-brand mx-auto" />
                  <p className="text-[10px] text-muted-foreground mt-1">Berangkat</p>
                  <p className="text-xs font-semibold text-foreground mt-0.5">
                    {formatDate(trip.departure_date)}
                  </p>
                </div>
                <div className="rounded-xl bg-muted/30 border border-border/50 p-3 text-center">
                  <Calendar className="w-4 h-4 text-brand-accent mx-auto" />
                  <p className="text-[10px] text-muted-foreground mt-1">Kembali</p>
                  <p className="text-xs font-semibold text-foreground mt-0.5">
                    {formatDate(trip.return_date)}
                  </p>
                </div>
                {trip.max_items && (
                  <div className="rounded-xl bg-muted/30 border border-border/50 p-3 text-center">
                    <Package className="w-4 h-4 text-success mx-auto" />
                    <p className="text-[10px] text-muted-foreground mt-1">Slot tersedia</p>
                    <p className="text-xs font-semibold text-foreground mt-0.5">
                      {slotsLeft} / {trip.max_items}
                    </p>
                  </div>
                )}
              </div>

              {/* Capacity bar */}
              {trip.max_items && (
                <div className="mt-4">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground">Kapasitas terisi</span>
                    <span className="font-medium text-foreground">
                      {trip.accepted_items}/{trip.max_items} item
                    </span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand to-brand-accent rounded-full transition-all"
                      style={{ width: `${fillPercentage}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Categories */}
          {trip.categories.length > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-sm font-semibold text-foreground mb-3">
                🏷️ Kategori yang diterima
              </h2>
              <div className="flex flex-wrap gap-2">
                {trip.categories.map((cat) => (
                  <span
                    key={cat}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-brand/5 text-brand border border-brand/10"
                  >
                    {getCategoryLabel(cat)}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Notes */}
          {trip.description && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <h2 className="text-sm font-semibold text-foreground mb-3">
                📝 Catatan dari Traveler
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {trip.description}
              </p>
            </div>
          )}

          {/* Reviews placeholder */}
          {provider && provider.traveler_review_count > 0 && (
            <div className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-semibold text-foreground">
                  ⭐ Ulasan ({provider.traveler_review_count})
                </h2>
                <div className="flex items-center gap-1.5">
                  <Star className="w-4 h-4 text-warning fill-warning" />
                  <span className="text-sm font-bold text-foreground">
                    {provider.traveler_rating.toFixed(1)}
                  </span>
                  <span className="text-xs text-muted-foreground">/5</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground text-center py-4">
                Ulasan akan ditampilkan setelah fitur review tersedia.
              </p>
            </div>
          )}
        </div>

        {/* Right column: Provider + CTA */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5 sticky top-28">
            {provider ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-brand/10 flex items-center justify-center text-lg font-bold text-brand shrink-0">
                    {provider.name?.[0] || "?"}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-semibold text-foreground text-sm">
                        {provider.name}
                      </h3>
                      {provider.is_verified && (
                        <CheckCircle2 className="w-4 h-4 text-brand fill-brand/20" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 mt-0.5">
                      {provider.traveler_rating > 0 && (
                        <>
                          <div className="flex items-center gap-0.5">
                            <Star className="w-3 h-3 text-warning fill-warning" />
                            <span className="text-xs font-medium text-foreground">
                              {provider.traveler_rating.toFixed(1)}
                            </span>
                          </div>
                          <span className="text-muted-foreground">·</span>
                        </>
                      )}
                      <span className="text-xs text-muted-foreground">
                        {provider.traveler_review_count} ulasan
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <MapPin className="w-3 h-3" />
                      Total trip
                    </span>
                    <span className="font-medium text-foreground">
                      {provider.traveler_trip_count} trip
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Package className="w-3 h-3" />
                      Total order
                    </span>
                    <span className="font-medium text-foreground">
                      {provider.traveler_order_count} order
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground flex items-center gap-1.5">
                      <Shield className="w-3 h-3" />
                      Bergabung
                    </span>
                    <span className="font-medium text-foreground">
                      {new Date(provider.created_at).toLocaleDateString("id-ID", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </div>
              </>
            ) : (
              <p className="text-sm text-muted-foreground text-center py-4">
                Info traveler tidak tersedia
              </p>
            )}

            {/* Price + CTA */}
            <div className="mt-5 pt-5 border-t border-border/50">
              <div className="flex items-baseline justify-between mb-4">
                <span className="text-xs text-muted-foreground">Service fee</span>
                <div>
                  <span className="text-xl font-bold text-foreground">
                    Rp {formatPrice(trip.fee_per_item)}
                  </span>
                  <span className="text-xs text-muted-foreground">/item</span>
                </div>
              </div>

              <Button className="w-full bg-brand hover:bg-brand-dark text-white font-semibold h-11 text-sm">
                Titip Barang
                <ArrowRight className="w-4 h-4 ml-1" />
              </Button>

              <Button variant="outline" className="w-full mt-2 h-10 text-sm">
                <MessageCircle className="w-4 h-4 mr-1" />
                Chat Traveler
              </Button>
            </div>

            {/* Trust badges */}
            <div className="mt-4 pt-4 border-t border-border/50 space-y-2">
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <Shield className="w-3.5 h-3.5 text-success" />
                Pembayaran dijamin aman via escrow
              </div>
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <CheckCircle2 className="w-3.5 h-3.5 text-success" />
                Garansi refund jika barang tidak sesuai
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
