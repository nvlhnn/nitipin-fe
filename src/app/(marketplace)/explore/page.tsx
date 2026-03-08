"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Navigation,
  ShoppingBag,
  MapPin,
  Star,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Globe,
  Home,
  Send,
  X,
  Loader2,
} from "lucide-react";
import {
  getPopularInternational,
  getPopularDomestic,
} from "@/lib/constants/destinations";
import { tripsApi } from "@/lib/api/trips";
import { requestsApi } from "@/lib/api/requests";
import { offersApi } from "@/lib/api/offers";
import { getCategoryLabel } from "@/lib/constants/status-maps";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { Trip, ItemRequest } from "@/lib/types";
import toast from "react-hot-toast";

const intlDestinations = getPopularInternational().map((c) => ({
  flag: c.flag,
  name: c.name,
}));

const domesticDestinations = getPopularDomestic().map((c) => ({
  flag: c.icon,
  name: c.name,
}));

export default function ExplorePage() {
  const [tripType, setTripType] = useState<"international" | "domestic">("international");
  const [trips, setTrips] = useState<Trip[]>([]);
  const [requests, setRequests] = useState<ItemRequest[]>([]);
  const [loadingTrips, setLoadingTrips] = useState(true);
  const [loadingRequests, setLoadingRequests] = useState(true);
  const [offerModal, setOfferModal] = useState<ItemRequest | null>(null);
  const [sentOffers, setSentOffers] = useState<Set<string>>(new Set());

  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { month: "short", day: "numeric" });

  // Fetch data when trip type changes
  useEffect(() => {
    setLoadingTrips(true);
    setLoadingRequests(true);

    tripsApi
      .getAll({ status: "open", trip_type: tripType, per_page: 12 })
      .then((res) => setTrips(res.data))
      .catch((error: unknown) => {
        setTrips([]);
        toast.error(getErrorMessage(error, "Gagal memuat data trip"));
      })
      .finally(() => setLoadingTrips(false));

    requestsApi
      .getAll({ status: "open", per_page: 12 })
      .then((res) => setRequests(res.data))
      .catch((error: unknown) => {
        setRequests([]);
        toast.error(getErrorMessage(error, "Gagal memuat data request"));
      })
      .finally(() => setLoadingRequests(false));
  }, [tripType]);

  const currentDestinations = tripType === "international" ? intlDestinations : domesticDestinations;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Trip type toggle */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => setTripType("international")}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
            tripType === "international"
              ? "border-brand bg-brand/5 text-brand shadow-sm"
              : "border-border bg-card text-muted-foreground hover:border-brand/30"
          }`}
        >
          <Globe className="w-4 h-4" />
          Internasional
        </button>
        <button
          type="button"
          onClick={() => setTripType("domestic")}
          className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
            tripType === "domestic"
              ? "border-brand bg-brand/5 text-brand shadow-sm"
              : "border-border bg-card text-muted-foreground hover:border-brand/30"
          }`}
        >
          <Home className="w-4 h-4" />
          Domestik
        </button>
      </div>

      {/* Popular destinations */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <MapPin className="w-5 h-5 text-brand" />
            {tripType === "international" ? "Destinasi Populer" : "Kota Populer"}
          </h2>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {currentDestinations.map((dest) => (
            <button
              type="button"
              key={dest.name}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-border bg-card hover:shadow-md hover:border-brand/20 transition-all group"
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">
                {dest.flag}
              </span>
              <p className="text-xs font-medium text-foreground">{dest.name}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <Tabs defaultValue="trips" className="space-y-6">
        <div className="flex items-center justify-between">
          <TabsList className="bg-muted/50">
            <TabsTrigger value="trips" className="gap-2">
              <Navigation className="w-3.5 h-3.5" />
              Trip Tersedia ({trips.length})
            </TabsTrigger>
            <TabsTrigger value="requests" className="gap-2">
              <ShoppingBag className="w-3.5 h-3.5" />
              Request Board ({requests.length})
            </TabsTrigger>
          </TabsList>
        </div>

        {/* Trips */}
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
                <Link
                  key={trip.id}
                  href={`/explore/trips/${trip.id}`}
                  className="block rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg hover:border-brand/20 transition-all group"
                >
                  <div className="h-1 bg-gradient-to-r from-brand to-brand-accent" />
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-2xl">
                          {trip.trip_type === "domestic" ? "🏠" : "✈️"}
                        </span>
                        <h3 className="mt-1 font-semibold text-foreground">
                          {trip.destination_city}
                        </h3>
                        <p className="text-xs text-muted-foreground">
                          {trip.origin_city
                            ? `${trip.origin_city} → ${trip.destination_city}`
                            : trip.destination_country}
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-[10px] bg-brand-light text-brand border-0">
                        Open
                      </Badge>
                    </div>

                    {trip.categories.length > 0 && (
                      <div className="mt-3 flex flex-wrap gap-1">
                        {trip.categories.slice(0, 3).map((c) => (
                          <span key={c} className="text-[10px] px-2 py-0.5 rounded-full bg-muted text-muted-foreground">
                            {getCategoryLabel(c)}
                          </span>
                        ))}
                      </div>
                    )}

                    <div className="mt-3 space-y-1 text-xs text-muted-foreground">
                      <div className="flex justify-between">
                        <span>📅 {formatDate(trip.departure_date)} – {formatDate(trip.return_date)}</span>
                        <span className="font-semibold text-foreground">
                          Rp {formatPrice(trip.fee_per_item)}/item
                        </span>
                      </div>
                      {trip.max_items && <div>📦 Maks. {trip.max_items} item</div>}
                    </div>

                    <div className="mt-3 pt-3 border-t border-border/50 flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-brand/10 flex items-center justify-center text-[11px] font-semibold text-brand shrink-0">
                          {trip.user?.name?.[0] || "?"}
                        </div>
                        <span className="text-xs text-foreground font-medium leading-none">
                          {trip.user?.name || "Unknown"}
                          {trip.user?.is_verified && (
                            <span className="ml-1 text-[10px] text-brand-accent">✓</span>
                          )}
                        </span>
                      </div>
                      {trip.user?.traveler_rating != null && trip.user.traveler_rating > 0 && (
                        <div className="flex items-center gap-1 text-xs text-muted-foreground">
                          <Star className="w-3 h-3 text-warning fill-warning" />
                          <span>{trip.user.traveler_rating.toFixed(1)}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Requests */}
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
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {requests.map((req) => (
                <div
                  key={req.id}
                  className="rounded-xl border border-border bg-card p-5 hover:shadow-lg hover:border-brand/20 transition-all"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-foreground text-sm">{req.product_name}</h3>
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
                    {sentOffers.has(req.id) ? (
                      <Badge variant="secondary" className="text-[10px] bg-success/10 text-success border-0">
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Offer Terkirim
                      </Badge>
                    ) : (
                      <Button
                        size="sm"
                        className="text-xs h-7 bg-brand hover:bg-brand-dark text-white hover:shadow-md active:scale-95 transition-all"
                        onClick={() => setOfferModal(req)}
                      >
                        Kirim Offer
                        <ArrowRight className="w-3 h-3 ml-1" />
                      </Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>

      {/* Offer Modal */}
      {offerModal && (
        <OfferModal
          request={offerModal}
          onClose={() => setOfferModal(null)}
          onSubmit={(reqId: string) => {
            setSentOffers((prev) => new Set(prev).add(reqId));
            setOfferModal(null);
          }}
        />
      )}
    </div>
  );
}

/* ── Offer Modal ── */
function OfferModal({
  request,
  onClose,
  onSubmit,
}: {
  request: ItemRequest;
  onClose: () => void;
  onSubmit: (reqId: string) => void;
}) {
  const [myTrips, setMyTrips] = useState<Trip[]>([]);
  const [selectedTripId, setSelectedTripId] = useState("");
  const [price, setPrice] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  useEffect(() => {
    tripsApi
      .getMine("open")
      .then((res) => {
        setMyTrips(res.data);
        if (res.data.length > 0) setSelectedTripId(res.data[0].id);
      })
      .catch((error: unknown) => {
        toast.error(getErrorMessage(error, "Gagal memuat trip aktif kamu"));
      });
  }, []);

  const handleSubmit = async () => {
    if (!selectedTripId) {
      toast.error("Pilih trip aktif terlebih dahulu");
      return;
    }

    if (!price) {
      toast.error("Masukkan harga yang ditawarkan");
      return;
    }

    const parsedPrice = Number.parseInt(price.replace(/\./g, ""), 10);
    if (!Number.isInteger(parsedPrice) || parsedPrice <= 0) {
      toast.error("Harga offer harus berupa angka positif");
      return;
    }

    setSubmitting(true);
    try {
      await offersApi.create({
        item_request_id: request.id,
        trip_id: selectedTripId,
        product_name: request.product_name,
        quantity: request.quantity,
        proposed_price: parsedPrice,
        message: message || undefined,
      });
      toast.success("Offer terkirim!");
      onSubmit(request.id);
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Gagal mengirim offer"));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Tutup modal"
      />

      <div className="relative bg-card border border-border rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-border">
          <div>
            <h2 className="text-base font-bold text-foreground">Kirim Offer</h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Tawarkan jasa titip untuk request ini
            </p>
          </div>
          <button type="button" onClick={onClose} className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted transition-colors">
            <X className="w-4 h-4 text-muted-foreground" />
          </button>
        </div>

        {/* Request summary */}
        <div className="p-4 md:p-5 border-b border-border bg-muted/30">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center text-lg shrink-0">
              🛍️
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">{request.product_name}</p>
              <div className="flex items-center gap-2 mt-0.5 text-xs text-muted-foreground">
                <span>{request.destination_country}</span>
                <span>·</span>
                <span>{getCategoryLabel(request.category)}</span>
                <span>·</span>
                <span>x{request.quantity}</span>
              </div>
              <p className="mt-1 text-xs font-semibold text-brand">
                Budget: Rp {formatPrice(request.max_budget)}
              </p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="p-4 md:p-5 space-y-4">
          {/* Select trip */}
          <div>
            <label htmlFor="offer-trip" className="text-xs font-medium text-foreground mb-1.5 block">
              Pilih Trip Kamu
            </label>
            <select
              id="offer-trip"
              value={selectedTripId}
              onChange={(e) => setSelectedTripId(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand/40"
            >
              {myTrips.length === 0 && (
                <option value="">Belum ada trip aktif</option>
              )}
              {myTrips.map((trip) => (
                <option key={trip.id} value={trip.id}>
                  {trip.destination_city}, {trip.destination_country} — {formatDate(trip.departure_date)}
                </option>
              ))}
            </select>
          </div>

          {/* Proposed price */}
          <div>
            <label htmlFor="offer-price" className="text-xs font-medium text-foreground mb-1.5 block">
              Harga yang Ditawarkan (total)
            </label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                Rp
              </span>
              <input
                id="offer-price"
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                placeholder="750.000"
                className="w-full rounded-xl border border-border bg-background pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand/40"
              />
            </div>
          </div>

          {/* Message */}
          <div>
            <label htmlFor="offer-message" className="text-xs font-medium text-foreground mb-1.5 block">
              Pesan untuk Requester
            </label>
            <textarea
              id="offer-message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Contoh: Saya bisa beliin dari toko resmi..."
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-sm resize-none h-20 focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand/40"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="p-4 md:p-5 border-t border-border flex gap-2">
          <Button variant="outline" className="flex-1 text-sm h-10" onClick={onClose}>
            Batal
          </Button>
          <Button
            className="flex-1 text-sm h-10 bg-brand hover:bg-brand-dark text-white hover:shadow-lg active:scale-[0.98] transition-all"
            onClick={handleSubmit}
            disabled={submitting}
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                Mengirim...
              </span>
            ) : (
              <span className="flex items-center gap-2">
                <Send className="w-4 h-4" />
                Kirim Offer
              </span>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
