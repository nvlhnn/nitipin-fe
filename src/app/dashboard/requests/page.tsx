"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ShoppingBag, ArrowRight, Clock, CheckCircle2, MessageSquare, Loader2 } from "lucide-react";
import { requestsApi } from "@/lib/api/requests";
import { getRequestStatusConfig, getCategoryLabel } from "@/lib/constants/status-maps";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { ItemRequest } from "@/lib/types";
import toast from "react-hot-toast";

export default function RequestsPage() {
  const [requests, setRequests] = useState<ItemRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    requestsApi.getMine()
      .then((res) => setRequests(res.data))
      .catch((error: unknown) => {
        toast.error(getErrorMessage(error, "Gagal memuat daftar request"));
      })
      .finally(() => setLoading(false));
  }, []);

  const openRequests = requests.filter((r) => r.status === "open");
  const matchedRequests = requests.filter((r) => r.status === "matched");
  const completedRequests = requests.filter((r) => r.status === "completed" || r.status === "fulfilled");

  const filtered =
    filterStatus === "all"
      ? requests
      : filterStatus === "completed"
      ? completedRequests
      : requests.filter((r) => r.status === filterStatus);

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
          <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
            Request Saya
          </h1>
          <p className="mt-0.5 text-xs md:text-sm text-muted-foreground">
            Barang yang kamu minta dari traveler
          </p>
        </div>
        <Link href="/dashboard/requests/create">
          <Button size="sm" className="bg-brand hover:bg-brand-dark text-white text-xs md:text-sm">
            <Plus className="w-3.5 h-3.5 mr-1" />
            Post Request
          </Button>
        </Link>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-1">
        <Badge
          variant="secondary"
          className={`cursor-pointer px-3 py-1 ${filterStatus === "all" ? "bg-brand text-white hover:bg-brand-dark" : "bg-muted hover:bg-muted/80"}`}
          onClick={() => setFilterStatus("all")}
        >
          Semua ({requests.length})
        </Badge>
        <Badge
          variant="secondary"
          className={`cursor-pointer px-3 py-1 ${filterStatus === "open" ? "bg-brand text-white hover:bg-brand-dark" : "bg-muted hover:bg-muted/80"}`}
          onClick={() => setFilterStatus("open")}
        >
          <Clock className="w-3 h-3 mr-1" />
          Open ({openRequests.length})
        </Badge>
        <Badge
          variant="secondary"
          className={`cursor-pointer px-3 py-1 ${filterStatus === "matched" ? "bg-brand text-white hover:bg-brand-dark" : "bg-muted hover:bg-muted/80"}`}
          onClick={() => setFilterStatus("matched")}
        >
          <MessageSquare className="w-3 h-3 mr-1" />
          Matched ({matchedRequests.length})
        </Badge>
        <Badge
          variant="secondary"
          className={`cursor-pointer px-3 py-1 ${filterStatus === "completed" ? "bg-brand text-white hover:bg-brand-dark" : "bg-muted hover:bg-muted/80"}`}
          onClick={() => setFilterStatus("completed")}
        >
          <CheckCircle2 className="w-3 h-3 mr-1" />
          Selesai ({completedRequests.length})
        </Badge>
      </div>

      {/* Empty state */}
      {requests.length === 0 && (
        <div className="text-center py-16">
          <ShoppingBag className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
          <h3 className="font-semibold text-foreground mb-1">Belum ada request</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Post request pertama kamu dan tunggu offer dari traveler.
          </p>
          <Link href="/dashboard/requests/create">
            <Button className="bg-brand hover:bg-brand-dark text-white">
              <Plus className="w-4 h-4 mr-1" />
              Post Request Pertama
            </Button>
          </Link>
        </div>
      )}

      {/* Request list */}
      <div className="space-y-3">
        {filtered.map((req) => {
          const statusConfig = getRequestStatusConfig(req.status);
          return (
            <Link
              key={req.id}
              href={`/dashboard/requests/${req.id}`}
              className={`block rounded-xl border bg-card p-3.5 md:p-5 hover:shadow-md transition-all ${
                req.status === "completed" || req.status === "fulfilled"
                  ? "border-border opacity-70 hover:opacity-100"
                  : req.status === "matched"
                  ? "border-warning/30 hover:border-warning/50"
                  : "border-border hover:border-brand/20"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-muted flex items-center justify-center text-base md:text-lg shrink-0">
                    🛍️
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground text-xs md:text-sm">
                      {req.product_name}
                    </h3>
                    <div className="flex items-center gap-1.5 md:gap-2 mt-0.5 text-[10px] md:text-xs text-muted-foreground flex-wrap">
                      <span>{req.destination_country}</span>
                      <span>·</span>
                      <span>{getCategoryLabel(req.category)}</span>
                      <span>·</span>
                      <span>x{req.quantity}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0">
                  <Badge
                    variant="secondary"
                    className={`text-[10px] border-0 ${statusConfig.bgColor} ${statusConfig.color}`}
                  >
                    {statusConfig.label}
                  </Badge>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              <div className="mt-2 md:mt-3 flex items-center gap-3 md:gap-4 text-[10px] md:text-xs text-muted-foreground">
                <span>💰 Rp {formatPrice(req.max_budget)}</span>
                <span className="ml-auto">{formatDate(req.created_at)}</span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
