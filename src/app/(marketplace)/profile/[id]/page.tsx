"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Globe,
  MapPin,
  MessageSquare,
  Navigation,
  Package,
  Shield,
  ShieldCheck,
  Star,
  Heart,
  Loader2,
} from "lucide-react";
import { usersApi } from "@/lib/api/users";
import { tripsApi } from "@/lib/api/trips";
import type { User, Trip } from "@/lib/types";

export default function PublicProfilePage() {
  const params = useParams();
  const profileId = params.id as string;
  const [profile, setProfile] = useState<User | null>(null);
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  useEffect(() => {
    usersApi
      .getById(profileId)
      .then(async (u) => {
        setProfile(u);
        // Try to fetch this user's public trips
        try {
          const res = await tripsApi.getAll({ status: "open", per_page: 6 });
          // Filter trips by this user
          setTrips(res.data.filter((t) => t.user_id === u.id));
        } catch {
          setTrips([]);
        }
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [profileId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20 min-h-[65vh]">
        <Loader2 className="w-6 h-6 animate-spin text-brand" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center min-h-[65vh] flex flex-col items-center justify-center">
        <div className="w-16 h-16 rounded-2xl bg-muted flex items-center justify-center mx-auto">
          <Package className="w-8 h-8 text-muted-foreground/50" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-foreground">
          Profil tidak ditemukan
        </h2>
        <Link href="/explore">
          <Button className="mt-6 bg-brand hover:bg-brand-dark text-white">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali ke Explore
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 md:py-10">
      {/* Back */}
      <Link
        href="/explore"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </Link>

      {/* Profile Header */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden">
        <div className="h-28 md:h-36 bg-gradient-to-br from-brand via-brand-dark to-brand relative">
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-10 w-20 h-20 bg-white/5 rounded-full translate-y-1/3" />
        </div>

        <div className="px-5 md:px-8 pb-6 -mt-10 md:-mt-12 relative">
          <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-brand border-4 border-card flex items-center justify-center text-2xl md:text-3xl font-bold text-white shadow-lg">
            {profile.name?.[0] || "?"}
          </div>

          <div className="mt-3 md:mt-4 flex flex-col md:flex-row md:items-start md:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
                  {profile.name}
                </h1>
                {profile.is_verified && <CheckCircle2 className="w-5 h-5 text-brand" />}
              </div>
              {profile.username && (
                <p className="text-sm text-muted-foreground mt-0.5">@{profile.username}</p>
              )}
              {profile.bio && (
                <p className="text-sm text-foreground/80 mt-2 max-w-lg leading-relaxed">
                  {profile.bio}
                </p>
              )}

              <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                {profile.city && (
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {profile.city}
                  </span>
                )}
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  Bergabung{" "}
                  {new Date(profile.created_at).toLocaleDateString("id-ID", {
                    month: "long",
                    year: "numeric",
                  })}
                </span>
              </div>

              <div className="flex items-center gap-2 mt-3">
                {profile.is_verified && (
                  <Badge variant="secondary" className="text-[10px] bg-success/10 text-success border-0 gap-1">
                    <Shield className="w-3 h-3" />
                    Verified
                  </Badge>
                )}
              </div>
            </div>

            <div className="flex gap-2 shrink-0">
              <Link href="/messages">
                <Button variant="outline" size="sm" className="text-xs hover:bg-brand/5 hover:text-brand hover:border-brand/30 transition-all">
                  <MessageSquare className="w-3.5 h-3.5 mr-1.5" />
                  Kirim Pesan
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mt-6">
        <div className="rounded-xl border border-border bg-card p-3 md:p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-amber-400 text-amber-400" />
            Rating Traveler
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-lg md:text-2xl font-bold text-foreground">
              {profile.traveler_rating > 0 ? profile.traveler_rating.toFixed(1) : "—"}
            </span>
            {profile.traveler_rating > 0 && <span className="text-[10px] text-muted-foreground">/ 5.0</span>}
          </div>
          <p className="text-[9px] md:text-[10px] text-muted-foreground mt-0.5">
            {profile.traveler_review_count} ulasan
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-3 md:p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Navigation className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Total Trip
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground mt-0.5">
            {profile.traveler_trip_count}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-3 md:p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Package className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Order Selesai
          </div>
          <p className="text-lg md:text-2xl font-bold text-foreground mt-0.5">
            {profile.traveler_order_count}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-3 md:p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Star className="w-3 h-3 md:w-3.5 md:h-3.5 fill-sky-400 text-sky-400" />
            Rating Requester
          </div>
          <div className="flex items-baseline gap-1.5 mt-0.5">
            <span className="text-lg md:text-2xl font-bold text-foreground">
              {profile.requester_rating > 0 ? profile.requester_rating.toFixed(1) : "—"}
            </span>
            {profile.requester_rating > 0 && <span className="text-[10px] text-muted-foreground">/ 5.0</span>}
          </div>
          <p className="text-[9px] md:text-[10px] text-muted-foreground mt-0.5">
            {profile.requester_review_count} ulasan
          </p>
        </div>
      </div>

      {/* Active Trips */}
      {trips.length > 0 && (
        <div className="mt-8">
          <h2 className="text-base md:text-lg font-semibold text-foreground flex items-center gap-2 mb-3">
            <Navigation className="w-4 h-4 md:w-5 md:h-5 text-brand" />
            Trip Aktif
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {trips.map((trip) => (
              <Link
                key={trip.id}
                href={`/explore/trips/${trip.id}`}
                className="rounded-xl border border-brand/20 bg-card p-4 hover:shadow-md hover:border-brand/40 transition-all group"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">
                    {trip.trip_type === "domestic" ? "🏠" : "✈️"}
                  </span>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground group-hover:text-brand transition-colors">
                      {trip.destination_city}, {trip.destination_country}
                    </h3>
                    <div className="flex items-center gap-1 mt-0.5 text-[10px] md:text-xs text-muted-foreground">
                      <Calendar className="w-3 h-3" />
                      {formatDate(trip.departure_date)} – {formatDate(trip.return_date)}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                  <span>💰 Rp {formatPrice(trip.fee_per_item)}/item</span>
                  {trip.max_items && (
                    <span className="text-brand font-medium">
                      {trip.max_items - trip.accepted_items} slot tersedia
                    </span>
                  )}
                </div>
                {trip.max_items && (
                  <div className="mt-2 h-1 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full"
                      style={{ width: `${(trip.accepted_items / trip.max_items) * 100}%` }}
                    />
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Reviews placeholder */}
      <div className="mt-8">
        <h2 className="text-base md:text-lg font-semibold text-foreground flex items-center gap-2 mb-4">
          <Star className="w-4 h-4 md:w-5 md:h-5 text-amber-400" />
          Ulasan ({profile.traveler_review_count + profile.requester_review_count})
        </h2>
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <Star className="w-8 h-8 text-muted-foreground/30 mx-auto" />
          <p className="mt-2 text-sm text-muted-foreground">
            Ulasan akan ditampilkan setelah fitur review tersedia
          </p>
        </div>
      </div>

      {/* Trust banner */}
      <div className="mt-8 mb-4 rounded-xl border border-brand/20 bg-brand/5 p-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-brand shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-foreground">
              Dilindungi Nitipin Guarantee
            </p>
            <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
              Semua transaksi melalui Nitipin dilindungi oleh sistem escrow.
              Dana kamu aman sampai barang tiba dan dikonfirmasi.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
