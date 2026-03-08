"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Navigation, ShoppingBag, SlidersHorizontal, Loader2 } from "lucide-react";
import { tripsApi } from "@/lib/api/trips";
import { requestsApi } from "@/lib/api/requests";
import { getCategoryLabel } from "@/lib/constants/status-maps";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { Trip, ItemRequest } from "@/lib/types";
import toast from "react-hot-toast";

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [trips, setTrips] = useState<Trip[]>([]);
  const [requests, setRequests] = useState<ItemRequest[]>([]);
  const [loadingTrips, setLoadingTrips] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);

  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { month: "short", day: "numeric" });

  const fetchData = useCallback(() => {
    setLoadingTrips(true);
    setLoadingRequests(true);

    tripsApi
      .getAll({ status: "open", q: searchQuery || undefined, per_page: 20 })
      .then((res) => setTrips(res.data))
      .catch((error: unknown) => {
        setTrips([]);
        toast.error(getErrorMessage(error, "Gagal memuat daftar trip"));
      })
      .finally(() => setLoadingTrips(false));

    requestsApi
      .getAll({ status: "open", q: searchQuery || undefined, per_page: 20 })
      .then((res) => setRequests(res.data))
      .catch((error: unknown) => {
        setRequests([]);
        toast.error(getErrorMessage(error, "Gagal memuat daftar request"));
      })
      .finally(() => setLoadingRequests(false));
  }, [searchQuery]);

  useEffect(() => {
    const timeout = setTimeout(fetchData, 300); // debounce search
    return () => clearTimeout(timeout);
  }, [fetchData]);

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Jelajahi
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Temukan trip dan request yang tersedia
        </p>
      </div>

      {/* Search */}
      <div className="flex gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari destinasi, barang, atau traveler..."
            className="pl-10 h-11"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="trips" className="space-y-6">
        <TabsList className="bg-muted/50">
          <TabsTrigger value="trips" className="gap-2">
            <Navigation className="w-3.5 h-3.5" />
            Trip ({trips.length})
          </TabsTrigger>
          <TabsTrigger value="requests" className="gap-2">
            <ShoppingBag className="w-3.5 h-3.5" />
            Request ({requests.length})
          </TabsTrigger>
        </TabsList>

        {/* Trips Tab */}
        <TabsContent value="trips">
          {loadingTrips ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin text-brand" />
            </div>
          ) : trips.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-16 text-center">
              <Navigation className="w-8 h-8 text-muted-foreground/40 mx-auto" />
              <p className="mt-2 text-sm text-muted-foreground">Belum ada trip tersedia</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {trips.map((trip) => (
                <Link key={trip.id} href={`/explore/trips/${trip.id}`}>
                  <div className="rounded-xl border border-border bg-card p-4 hover:shadow-md hover:border-brand/20 transition-all cursor-pointer group h-full">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-xl">
                          {trip.trip_type === "domestic" ? "🏠" : "✈️"}
                        </span>
                        <h3 className="mt-1 font-semibold text-foreground text-sm">
                          {trip.destination_city}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {trip.destination_country}
                        </p>
                      </div>
                      <Badge
                        variant="secondary"
                        className="text-[10px] bg-brand-light text-brand border-0"
                      >
                        Open
                      </Badge>
                    </div>

                    {trip.categories.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {trip.categories.slice(0, 3).map((c) => (
                          <span
                            key={c}
                            className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
                          >
                            {getCategoryLabel(c)}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                      <div className="flex justify-between">
                        <span>
                          📅 {formatDate(trip.departure_date)} – {formatDate(trip.return_date)}
                        </span>
                        <span className="font-medium text-foreground">
                          Rp {formatPrice(trip.fee_per_item)}/item
                        </span>
                      </div>
                      {trip.max_items && (
                        <div>📦 Maks. {trip.max_items} item</div>
                      )}
                    </div>

                    {/* Provider */}
                    <div className="mt-3 pt-3 border-t border-border/50 flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-[10px] font-semibold text-brand">
                        {trip.user?.name?.[0] || "?"}
                      </div>
                      <span className="text-xs text-foreground font-medium">
                        {trip.user?.name || "Unknown"}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Requests Tab */}
        <TabsContent value="requests">
          {loadingRequests ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-6 h-6 animate-spin text-brand" />
            </div>
          ) : requests.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-16 text-center">
              <ShoppingBag className="w-8 h-8 text-muted-foreground/40 mx-auto" />
              <p className="mt-2 text-sm text-muted-foreground">Belum ada request tersedia</p>
            </div>
          ) : (
            <div className="space-y-3">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-border bg-card p-5 hover:shadow-md hover:border-brand/20 transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-foreground text-sm">
                        {req.product_name}
                      </h3>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{req.destination_country}</span>
                        <span>·</span>
                        <span>{getCategoryLabel(req.category)}</span>
                        <span>·</span>
                        <span>x{req.quantity}</span>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground text-sm">
                        Rp {formatPrice(req.max_budget)}
                      </p>
                      <p className="text-[10px] text-muted-foreground">budget</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 rounded-full bg-brand-accent/10 flex items-center justify-center text-[10px] font-semibold text-brand-accent">
                        {req.user?.name?.[0] || "?"}
                      </div>
                      <span className="text-xs text-foreground font-medium">
                        {req.user?.name || "Unknown"}
                      </span>
                    </div>
                    <Link href="/explore">
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs h-7 text-brand border-brand/30 hover:bg-brand/5"
                      >
                        Buka Marketplace
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
