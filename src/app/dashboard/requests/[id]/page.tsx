"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Edit3,
  Eye,
  MessageSquare,
  Package,
  ShieldCheck,
  Star,
  Users,
  XCircle,
  Loader2,
} from "lucide-react";
import { requestsApi } from "@/lib/api/requests";
import { offersApi } from "@/lib/api/offers";
import { getRequestStatusConfig, getCategoryLabel } from "@/lib/constants/status-maps";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { ItemRequest, Offer } from "@/lib/types";
import toast from "react-hot-toast";

export default function RequestDetailPage() {
  const params = useParams();
  const requestId = params.id as string;
  const [req, setReq] = useState<ItemRequest | null>(null);
  const [offers, setOffers] = useState<Offer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const request = await requestsApi.getOne(requestId);
        setReq(request);
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, "Gagal memuat detail request"));
        setLoading(false);
        return;
      }

      try {
        const requestOffers = await offersApi.getByRequest(requestId);
        setOffers(requestOffers);
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, "Gagal memuat daftar offer"));
        setOffers([]);
      }

      setLoading(false);
    };

    load();
  }, [requestId]);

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

  if (!req) {
    return (
      <div className="max-w-4xl mx-auto text-center py-20">
        <p className="text-muted-foreground">Request tidak ditemukan</p>
        <Link href="/dashboard/requests">
          <Button variant="outline" className="mt-4">
            <ArrowLeft className="w-4 h-4 mr-1" /> Kembali
          </Button>
        </Link>
      </div>
    );
  }

  const statusCfg = getRequestStatusConfig(req.status);
  const pendingOffers = offers.filter((o) => o.status === "pending");
  const acceptedOffer = offers.find((o) => o.status === "accepted");
  const rejectedOffers = offers.filter((o) => o.status === "rejected");

  return (
    <div className="max-w-4xl mx-auto">
      {/* Back */}
      <Link
        href="/dashboard/requests"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali ke Request
      </Link>

      {/* Request Header */}
      <div className="rounded-xl border border-border bg-card overflow-hidden mb-6">
        <div className="p-4 md:p-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-xl bg-muted flex items-center justify-center text-2xl md:text-3xl shrink-0">
              🛍️
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h1 className="text-base md:text-lg font-bold text-foreground">
                    {req.product_name}
                  </h1>
                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground flex-wrap">
                    <span>{getCategoryLabel(req.category)}</span>
                    <span>·</span>
                    <span>x{req.quantity}</span>
                    <span>·</span>
                    <span>{req.destination_country}</span>
                  </div>
                </div>
                <Badge
                  variant="secondary"
                  className={`text-[10px] md:text-xs border-0 shrink-0 ${statusCfg.color} ${statusCfg.bgColor}`}
                >
                  {statusCfg.label}
                </Badge>
              </div>

              {req.notes && (
                <p className="mt-2 text-xs text-muted-foreground italic bg-muted/50 rounded-lg px-3 py-2">
                  &ldquo;{req.notes}&rdquo;
                </p>
              )}

              <div className="mt-3 flex items-center gap-4 text-[10px] md:text-xs text-muted-foreground flex-wrap">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {formatDate(req.created_at)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {offers.length} offer
                </span>
                <span className="font-semibold text-foreground text-xs md:text-sm">
                  Budget: Rp {formatPrice(req.max_budget)}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main content: 2 columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Offers */}
        <div className="lg:col-span-2 space-y-6">
          {/* Accepted traveler card */}
          {acceptedOffer && (
            <div className="rounded-xl border-2 border-success/30 bg-success/[0.03] p-4 md:p-5">
              <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-success" />
                Traveler Terpilih
              </h2>
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-brand/10 flex items-center justify-center text-sm font-bold text-brand">
                  {acceptedOffer.from_user?.name?.[0] || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold text-foreground">
                      {acceptedOffer.from_user?.name || "Unknown"}
                    </p>
                    {acceptedOffer.from_user?.is_verified && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-brand" />
                    )}
                  </div>
                  <p className="text-xs text-brand font-medium mt-1">
                    Harga: Rp {formatPrice(acceptedOffer.proposed_price)}/item
                  </p>
                </div>
              </div>
              <div className="mt-3 flex gap-2">
                <Link href={`/messages?offerId=${acceptedOffer.id}`}>
                  <Button variant="outline" size="sm" className="text-xs h-8">
                    <MessageSquare className="w-3 h-3 mr-1.5" />
                    Chat
                  </Button>
                </Link>
              </div>
            </div>
          )}

          {/* Pending offers */}
          {pendingOffers.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                <Clock className="w-4 h-4 text-warning" />
                Offer Masuk ({pendingOffers.length})
              </h2>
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

          {/* Rejected offers */}
          {rejectedOffers.length > 0 && (
            <div>
              <h2 className="text-sm font-semibold text-muted-foreground mb-3 flex items-center gap-2">
                <XCircle className="w-4 h-4 text-muted-foreground/60" />
                Ditolak ({rejectedOffers.length})
              </h2>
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
              <p className="mt-2 text-sm text-muted-foreground">Belum ada offer dari traveler</p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                Request kamu akan ditampilkan di marketplace untuk traveler yang tepat
              </p>
            </div>
          )}
        </div>

        {/* Right sidebar */}
        <div className="space-y-4">
          {/* Request summary */}
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-wider font-medium">
              Detail Request
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Barang</span>
                <span className="text-foreground font-medium text-right max-w-[160px] truncate">
                  {req.product_name}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Jumlah</span>
                <span className="text-foreground">x{req.quantity}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Kategori</span>
                <span className="text-foreground">{getCategoryLabel(req.category)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Asal</span>
                <span className="text-foreground">{req.destination_country}</span>
              </div>
              {req.deadline && (
                <div className="flex items-center justify-between text-xs">
                  <span className="text-muted-foreground">Deadline</span>
                  <span className="text-foreground">{formatDate(req.deadline)}</span>
                </div>
              )}
              <Separator />
              <div className="flex items-center justify-between text-sm">
                <span className="font-semibold text-foreground">Budget</span>
                <span className="font-bold text-brand">Rp {formatPrice(req.max_budget)}</span>
              </div>
            </div>
          </div>

          {/* Status info */}
          <div className="rounded-xl border border-border bg-card p-4">
            <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-wider font-medium">
              Status
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="secondary" className={`text-[10px] border-0 ${statusCfg.color} ${statusCfg.bgColor}`}>
                  {statusCfg.label}
                </Badge>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Dibuat</span>
                <span className="text-foreground">{formatDate(req.created_at)}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-muted-foreground">Total Offer</span>
                <span className="text-foreground">{offers.length}</span>
              </div>
            </div>
          </div>

          {/* Escrow trust banner */}
          <div className="rounded-xl border border-brand/20 bg-brand/5 p-3.5">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-medium text-foreground">Transaksi Aman</p>
                <p className="text-[10px] text-muted-foreground mt-0.5 leading-relaxed">
                  Dana kamu aman di escrow Nitipin sampai barang diterima dan dikonfirmasi.
                </p>
              </div>
            </div>
          </div>

          {/* Actions */}
          {req.status === "open" && (
            <div className="rounded-xl border border-border bg-card p-4">
              <p className="text-[10px] text-muted-foreground mb-3 uppercase tracking-wider font-medium">
                Aksi
              </p>
              <div className="space-y-2">
                <Button variant="outline" size="sm" className="w-full text-xs h-8 justify-start">
                  <Edit3 className="w-3 h-3 mr-2" />
                  Edit Request
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="w-full text-xs h-8 justify-start text-destructive hover:text-destructive hover:bg-destructive/5"
                >
                  <XCircle className="w-3 h-3 mr-2" />
                  Batalkan Request
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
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
          ? "border-brand/20 hover:shadow-sm"
          : offer.status === "rejected"
          ? "border-border opacity-60"
          : "border-success/30 bg-success/[0.02]"
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-sm font-bold text-brand shrink-0">
            {offer.from_user?.name?.[0] || "?"}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-semibold text-foreground">
                {offer.from_user?.name || "Unknown"}
              </p>
              {offer.from_user?.is_verified && (
                <CheckCircle2 className="w-3 h-3 text-brand" />
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-2 mt-0.5 text-[10px] text-muted-foreground">
              {offer.from_user?.traveler_rating != null && offer.from_user.traveler_rating > 0 && (
                <>
                  <span className="flex items-center gap-0.5">
                    <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                    {offer.from_user.traveler_rating.toFixed(1)}
                  </span>
                  <span>·</span>
                </>
              )}
              <span>{offer.from_user?.traveler_trip_count ?? 0} trips</span>
            </div>

            {/* Price */}
            <p className="text-xs text-brand font-medium mt-1">
              Harga: Rp {formatPrice(offer.proposed_price)}/item
            </p>

            {/* Message */}
            {offer.message && (
              <p className="text-xs text-muted-foreground mt-1.5 italic bg-muted/50 rounded-lg px-2.5 py-1.5 leading-relaxed">
                &ldquo;{offer.message}&rdquo;
              </p>
            )}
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
              <Link href={`/messages?offerId=${offer.id}`}>
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-xs h-7 px-3 w-full hover:bg-brand/10 hover:text-brand"
                >
                  <MessageSquare className="w-3 h-3 mr-1" />
                  Chat
                </Button>
              </Link>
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
