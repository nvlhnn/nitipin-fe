"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Calendar,
  Users,
  Clock,
  CheckCircle2,
  XCircle,
  MessageSquare,
  TrendingUp,
  Loader2,
  Package,
  type LucideIcon,
} from "lucide-react";
import { tripsApi } from "@/lib/api/trips";
import { offersApi } from "@/lib/api/offers";
import { getTripStatusConfig, getCategoryLabel } from "@/lib/constants/status-maps";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { Trip, Offer } from "@/lib/types";
import toast from "react-hot-toast";

type Tab = "offers" | "info";

export default function TripDetailPage() {
  const params = useParams();
  const tripId = params.id as string;
  const [trip, setTrip] = useState<Trip | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>("offers");

  useEffect(() => {
    const load = async () => {
      try {
        const tripData = await tripsApi.getOne(tripId);
        setTrip(tripData);
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, "Gagal memuat detail trip"));
        setLoading(false);
        return;
      }

      try {
        const tripOffers = await offersApi.getByTrip(tripId);
        setOffers(tripOffers);
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, "Gagal memuat daftar offer"));
        setOffers([]);
      }

      setLoading(false);
    };

    load();
  }, [tripId]);

  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);
  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" });

  const handleAcceptOffer = async (offerId: string) => {
    try {
      await offersApi.update(offerId, { status: "accepted" });
      setOffers((prev) => prev.map((o) => (o.id === offerId ? { ...o, status: "accepted" } : o)));
      toast.success("Offer diterima!");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Gagal menerima offer"));
    }
  };

  const handleRejectOffer = async (offerId: string) => {
    try {
      await offersApi.update(offerId, { status: "rejected" });
      setOffers((prev) => prev.map((o) => (o.id === offerId ? { ...o, status: "rejected" } : o)));
      toast.success("Offer ditolak");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Gagal menolak offer"));
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 animate-spin text-brand" />
      </div>
    );
  }

  if (!trip) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-muted-foreground">Trip tidak ditemukan</p>
        <Link href="/dashboard/trips">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali
          </Button>
        </Link>
      </div>
    );
  }

  const statusCfg = getTripStatusConfig(trip.status);
  const pendingOffers = offers.filter((o) => o.status === "pending");
  const acceptedOffers = offers.filter((o) => o.status === "accepted");
  const rejectedOffers = offers.filter((o) => o.status === "rejected");

  const TABS: { id: Tab; label: string; count?: number }[] = [
    { id: "offers", label: "Offer Masuk", count: offers.length },
    { id: "info", label: "Info Trip" },
  ];

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back */}
      <Link
        href="/dashboard/trips"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Trip Saya
      </Link>

      {/* Trip header card */}
      <div className="rounded-xl bg-gradient-to-br from-brand via-brand-dark to-brand p-5 md:p-6 text-white relative overflow-hidden mb-6">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />

        <div className="flex items-start justify-between relative">
          <div className="flex items-center gap-3">
            <span className="text-3xl md:text-4xl">
              {trip.trip_type === "domestic" ? "🏠" : "✈️"}
            </span>
            <div>
              <h1 className="text-lg md:text-xl font-bold tracking-tight">
                {trip.destination_city}, {trip.destination_country}
              </h1>
              <div className="flex items-center gap-3 mt-1 text-sm text-white/70">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  {formatDate(trip.departure_date)} – {formatDate(trip.return_date)}
                </span>
              </div>
            </div>
          </div>
          <Badge className="border-0 text-xs bg-white/20 text-white">
            {statusCfg.label}
          </Badge>
        </div>

        {trip.description && (
          <p className="mt-3 text-sm text-white/60 max-w-xl">{trip.description}</p>
        )}

        {/* Slot progress */}
        {trip.max_items && (
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-white/60 mb-1">
              <span>Slot terisi</span>
              <span>{trip.accepted_items}/{trip.max_items}</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-white/50 rounded-full"
                style={{ width: `${(trip.accepted_items / trip.max_items) * 100}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3 mb-6">
        <StatCard label="Total Offer" value={offers.length.toString()} icon={Users} color="text-foreground" />
        <StatCard label="Menunggu" value={pendingOffers.length.toString()} icon={Clock} color="text-warning" />
        <StatCard label="Diterima" value={acceptedOffers.length.toString()} icon={CheckCircle2} color="text-success" />
        <StatCard label="Fee/Item" value={`Rp ${formatPrice(trip.fee_per_item)}`} icon={TrendingUp} color="text-brand" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-border">
        {TABS.map((tab) => (
          <button
            type="button"
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 md:px-4 py-2.5 text-xs md:text-sm font-medium transition-colors relative ${
              activeTab === tab.id ? "text-brand" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span className={`ml-1.5 text-[10px] px-1.5 py-0.5 rounded-full ${
                activeTab === tab.id ? "bg-brand/10 text-brand" : "bg-muted text-muted-foreground"
              }`}>
                {tab.count}
              </span>
            )}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-brand rounded-t-full" />
            )}
          </button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === "offers" && (
        <div className="space-y-6">
          {/* Pending offers */}
          {pendingOffers.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-warning" />
                Menunggu Persetujuan ({pendingOffers.length})
              </h3>
              <div className="space-y-2">
                {pendingOffers.map((offer) => (
                  <OfferCard
                    key={offer.id}
                    offer={offer}
                    showActions
                    onAccept={handleAcceptOffer}
                    onReject={handleRejectOffer}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Accepted */}
          {acceptedOffers.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" />
                Diterima ({acceptedOffers.length})
              </h3>
              <div className="space-y-2">
                {acceptedOffers.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            </div>
          )}

          {/* Rejected */}
          {rejectedOffers.length > 0 && (
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                <XCircle className="w-4 h-4 text-destructive/60" />
                Ditolak ({rejectedOffers.length})
              </h3>
              <div className="space-y-2">
                {rejectedOffers.map((offer) => (
                  <OfferCard key={offer.id} offer={offer} />
                ))}
              </div>
            </div>
          )}

          {/* Empty */}
          {offers.length === 0 && (
            <div className="rounded-xl border border-dashed border-border p-10 text-center">
              <Users className="w-8 h-8 text-muted-foreground/40 mx-auto" />
              <p className="mt-2 text-sm text-muted-foreground">Belum ada offer masuk</p>
            </div>
          )}
        </div>
      )}

      {activeTab === "info" && (
        <div className="rounded-xl border border-border bg-card p-5 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tipe Trip</span>
            <span className="text-foreground font-medium capitalize">{trip.trip_type}</span>
          </div>
          {trip.origin_city && (
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Kota Asal</span>
              <span className="text-foreground">{trip.origin_city}</span>
            </div>
          )}
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Destinasi</span>
            <span className="text-foreground">{trip.destination_city}, {trip.destination_country}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Fee per item</span>
            <span className="text-foreground font-medium">Rp {formatPrice(trip.fee_per_item)}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Maks item</span>
            <span className="text-foreground">{trip.max_items ?? "Tidak dibatasi"}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Kategori</span>
            <span className="text-foreground">
              {trip.categories.map((c) => getCategoryLabel(c)).join(", ")}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Stat card ── */
function StatCard({ label, value, icon: Icon, color }: { label: string; value: string; icon: LucideIcon; color: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-2.5 md:p-3.5">
      <div className="flex items-center gap-1.5 text-muted-foreground text-[10px] md:text-xs">
        <Icon className="w-3 h-3 md:w-3.5 md:h-3.5" />
        {label}
      </div>
      <p className={`mt-0.5 text-sm md:text-lg font-bold ${color}`}>{value}</p>
    </div>
  );
}

/* ── Offer Card ── */
function OfferCard({
  offer,
  showActions = false,
  onAccept,
  onReject,
}: {
  offer: Offer;
  showActions?: boolean;
  onAccept?: (id: string) => void;
  onReject?: (id: string) => void;
}) {
  const formatPrice = (n: number) => new Intl.NumberFormat("id-ID").format(n);

  return (
    <div
      className={`rounded-xl border bg-card p-4 transition-all ${
        offer.status === "pending"
          ? "border-warning/30 bg-warning/[0.02]"
          : offer.status === "rejected"
          ? "border-border opacity-50"
          : "border-border"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="w-9 h-9 rounded-full bg-brand/10 flex items-center justify-center text-sm font-bold text-brand shrink-0">
            {offer.from_user?.name?.[0] || "?"}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-semibold text-foreground">
                {offer.from_user?.name || "Unknown"}
              </p>
              {offer.from_user?.is_verified && (
                <CheckCircle2 className="w-3 h-3 text-brand" />
              )}
            </div>
            <p className="text-xs text-foreground mt-0.5 font-medium">
              {offer.product_name}{" "}
              <span className="text-muted-foreground font-normal">x{offer.quantity}</span>
            </p>
            {offer.message && (
              <p className="text-[11px] text-muted-foreground mt-1 italic">
                &ldquo;{offer.message}&rdquo;
              </p>
            )}
            <div className="flex items-center gap-3 mt-2 text-[10px] text-muted-foreground">
              <span>💰 Rp {formatPrice(offer.proposed_price)}</span>
              <span>📅 {new Date(offer.created_at).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
            </div>
          </div>
        </div>

        <div className="shrink-0">
          {showActions ? (
            <div className="flex flex-col gap-1.5">
              <Button
                size="sm"
                className="bg-success hover:bg-emerald-600 text-white text-xs h-7 px-3"
                onClick={() => onAccept?.(offer.id)}
              >
                <CheckCircle2 className="w-3 h-3 mr-1" />
                Terima
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-xs h-7 px-3 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                onClick={() => onReject?.(offer.id)}
              >
                <XCircle className="w-3 h-3 mr-1" />
                Tolak
              </Button>
            </div>
          ) : (
            <Badge
              variant="secondary"
              className={`text-[10px] border-0 ${
                offer.status === "accepted"
                  ? "bg-success/10 text-success"
                  : "bg-destructive/10 text-destructive"
              }`}
            >
              {offer.status === "accepted" ? "Diterima" : "Ditolak"}
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
