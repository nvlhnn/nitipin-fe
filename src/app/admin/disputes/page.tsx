"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  AlertTriangle,
  Clock,
  CheckCircle,
  XCircle,
  Eye,
} from "lucide-react";

const sampleDisputes = [
  {
    id: "DSP-001",
    orderId: "ORD-1234",
    requester: "Kevin L.",
    provider: "Naufal H.",
    item: "Nike Air Max 90",
    reason: "Barang tidak sesuai deskripsi — warna berbeda dari yang diminta",
    amount: "2.500.000",
    status: "open",
    createdAt: "2026-02-24",
  },
  {
    id: "DSP-002",
    orderId: "ORD-1189",
    requester: "Dini W.",
    provider: "Sari M.",
    item: "Laneige Water Sleeping Mask",
    reason: "Barang rusak saat sampai — kemasan bocor",
    amount: "350.000",
    status: "open",
    createdAt: "2026-02-25",
  },
  {
    id: "DSP-003",
    orderId: "ORD-1102",
    requester: "Andi R.",
    provider: "Budi P.",
    item: "Nintendo Switch OLED",
    reason: "Barang tidak dikirim setelah 14 hari",
    amount: "4.500.000",
    status: "resolved",
    resolution: "refunded",
    resolvedAt: "2026-02-23",
    createdAt: "2026-02-20",
  },
];

export default function AdminDisputesPage() {
  const [filterStatus, setFilterStatus] = useState("all");

  const filtered = sampleDisputes.filter(
    (d) => filterStatus === "all" || d.status === filterStatus
  );

  return (
    <div className="max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Disputes
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Kelola sengketa antara Provider dan Requester
        </p>
      </div>

      {/* Filter */}
      <div className="flex gap-3 mb-6">
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-40 h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="open">Open</SelectItem>
            <SelectItem value="resolved">Resolved</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* List */}
      <div className="space-y-3">
        {filtered.map((dispute) => (
          <div
            key={dispute.id}
            className="rounded-xl border border-border bg-card p-5 hover:shadow-sm transition-all"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="font-semibold text-foreground text-sm">
                    {dispute.id}
                  </h3>
                  <span className="text-xs text-muted-foreground">
                    · Order {dispute.orderId}
                  </span>
                  <Badge
                    variant="secondary"
                    className={`text-[10px] border-0 ${
                      dispute.status === "open"
                        ? "bg-warning/10 text-warning"
                        : "bg-success/10 text-success"
                    }`}
                  >
                    {dispute.status === "open" ? (
                      <>
                        <Clock className="w-3 h-3 mr-1" />
                        Open
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-3 h-3 mr-1" />
                        Resolved
                      </>
                    )}
                  </Badge>
                </div>

                <p className="mt-2 text-sm text-foreground">{dispute.item}</p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {dispute.reason}
                </p>

                <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
                  <span>
                    Requester:{" "}
                    <span className="text-foreground font-medium">
                      {dispute.requester}
                    </span>
                  </span>
                  <span>
                    Provider:{" "}
                    <span className="text-foreground font-medium">
                      {dispute.provider}
                    </span>
                  </span>
                  <span>
                    Nilai:{" "}
                    <span className="text-foreground font-medium">
                      Rp {dispute.amount}
                    </span>
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 ml-4">
                {dispute.status === "open" ? (
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="text-xs h-8"
                      >
                        Resolve
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>
                          Resolve Dispute {dispute.id}
                        </DialogTitle>
                      </DialogHeader>
                      <div className="space-y-4 py-2">
                        <div className="bg-muted/50 rounded-lg p-3 text-sm">
                          <p className="font-medium">{dispute.item}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {dispute.reason}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Nilai: Rp {dispute.amount}
                          </p>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm">Keputusan</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Pilih keputusan" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="refund">
                                Refund ke Requester
                              </SelectItem>
                              <SelectItem value="release">
                                Release ke Provider
                              </SelectItem>
                              <SelectItem value="partial">
                                Refund Sebagian
                              </SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm">Catatan Admin</Label>
                          <Textarea
                            placeholder="Jelaskan alasan keputusan..."
                            className="resize-none"
                          />
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          className="bg-brand hover:bg-brand-dark text-white"
                        >
                          Konfirmasi
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                ) : (
                  <Badge
                    variant="secondary"
                    className="text-[10px] bg-success/10 text-success border-0"
                  >
                    {"resolution" in dispute && dispute.resolution === "refunded"
                      ? "Refunded"
                      : "Released"}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
