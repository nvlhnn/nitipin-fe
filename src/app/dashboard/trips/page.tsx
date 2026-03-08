"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Navigation, Calendar, ArrowRight, Users, TrendingUp, Loader2 } from "lucide-react";
import { tripsApi } from "@/lib/api/trips";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { Trip } from "@/lib/types";
import toast from "react-hot-toast";

export default function TripsPage() {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    tripsApi.getMine()
      .then((res) => setTrips(res.data))
      .catch((error: unknown) => {
        toast.error(getErrorMessage(error, "Gagal memuat daftar trip"));
      })
      .finally(() => setLoading(false));
  }, []);

  const activeTrips = trips.filter((t) => t.status === "open" || t.status === "in_progress");
  const pastTrips = trips.filter((t) => t.status === "completed" || t.status === "cancelled");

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
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Trip Saya
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Kelola trip dan terima pesanan dari requester
          </p>
        </div>
        <Link href="/dashboard/trips/create">
          <Button className="bg-brand hover:bg-brand-dark text-white">
            <Plus className="w-4 h-4 mr-1" />
            Buat Trip
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 md:gap-3 mb-6">
        <div className="rounded-xl border border-border bg-card p-2.5 md:p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Navigation className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Total Trip
          </div>
          <p className="mt-0.5 text-base md:text-xl font-bold text-foreground">{trips.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-2.5 md:p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <Users className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Aktif
          </div>
          <p className="mt-0.5 text-base md:text-xl font-bold text-foreground">{activeTrips.length}</p>
        </div>
        <div className="rounded-xl border border-border bg-card p-2.5 md:p-4">
          <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
            <TrendingUp className="w-3 h-3 md:w-3.5 md:h-3.5" />
            Selesai
          </div>
          <p className="mt-0.5 text-base md:text-xl font-bold text-foreground">{pastTrips.length}</p>
        </div>
      </div>

      {/* Empty state */}
      {trips.length === 0 && (
        <div className="text-center py-16">
          <Navigation className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">Belum ada trip</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Buat trip pertama kamu dan mulai terima request dari requester.
          </p>
          <Link href="/dashboard/trips/create">
            <Button className="bg-brand hover:bg-brand-dark text-white">
              <Plus className="w-4 h-4 mr-1" />
              Buat Trip Pertama
            </Button>
          </Link>
        </div>
      )}

      {/* Active Trips */}
      {activeTrips.length > 0 && (
        <div className="mb-8">
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
            Trip Aktif ({activeTrips.length})
          </h2>
          <div className="space-y-3">
            {activeTrips.map((trip) => (
              <Link
                key={trip.id}
                href={`/dashboard/trips/${trip.id}`}
                className="block rounded-xl border border-brand/20 bg-card p-3.5 md:p-5 hover:shadow-md hover:border-brand/40 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 md:gap-3">
                    <span className="text-xl md:text-2xl">
                      {trip.trip_type === "domestic" ? "🏠" : "✈️"}
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground text-xs md:text-sm">
                        {trip.destination_city}, {trip.destination_country}
                      </h3>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[10px] md:text-xs text-muted-foreground">
                        <Calendar className="w-2.5 h-2.5 md:w-3 md:h-3" />
                        {formatDate(trip.departure_date)} – {formatDate(trip.return_date)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="text-[9px] md:text-[10px] border-0 bg-brand-light text-brand"
                    >
                      {trip.status === "open" ? "Open" : "In Progress"}
                    </Badge>
                    <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="mt-2 md:mt-3 flex items-center gap-3 md:gap-4 text-[10px] md:text-xs text-muted-foreground flex-wrap">
                  <span>💰 Rp {formatPrice(trip.fee_per_item)}/item</span>
                  <span>📦 {trip.accepted_items}/{trip.max_items ?? "∞"} slot</span>
                  <span>{trip.categories.length} kategori</span>
                </div>
                {trip.max_items && (
                  <div className="mt-1.5 md:mt-2 h-1 md:h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-brand rounded-full transition-all"
                      style={{ width: `${(trip.accepted_items / trip.max_items) * 100}%` }}
                    />
                  </div>
                )}
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Past Trips */}
      {pastTrips.length > 0 && (
        <div>
          <h2 className="text-sm font-semibold text-muted-foreground mb-3">
            Trip Selesai ({pastTrips.length})
          </h2>
          <div className="space-y-3">
            {pastTrips.map((trip) => (
              <Link
                key={trip.id}
                href={`/dashboard/trips/${trip.id}`}
                className="block rounded-xl border border-border bg-card p-3.5 md:p-5 hover:shadow-md hover:border-brand/20 transition-all opacity-80 hover:opacity-100"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 md:gap-3">
                    <span className="text-xl md:text-2xl">
                      {trip.trip_type === "domestic" ? "🏠" : "✈️"}
                    </span>
                    <div>
                      <h3 className="font-semibold text-foreground text-xs md:text-sm">
                        {trip.destination_city}, {trip.destination_country}
                      </h3>
                      <div className="flex items-center gap-1.5 mt-0.5 text-[10px] md:text-xs text-muted-foreground">
                        <Calendar className="w-2.5 h-2.5 md:w-3 md:h-3" />
                        {formatDate(trip.departure_date)} – {formatDate(trip.return_date)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="secondary"
                      className="text-[9px] md:text-[10px] border-0 bg-success/10 text-success"
                    >
                      Selesai
                    </Badge>
                    <ArrowRight className="w-3.5 h-3.5 md:w-4 md:h-4 text-muted-foreground" />
                  </div>
                </div>
                <div className="mt-2 md:mt-3 flex items-center gap-3 md:gap-4 text-[10px] md:text-xs text-muted-foreground flex-wrap">
                  <span>💰 Rp {formatPrice(trip.fee_per_item)}/item</span>
                  <span>📦 {trip.accepted_items}/{trip.max_items ?? "∞"} slot</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
