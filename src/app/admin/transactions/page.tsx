"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, ArrowUpRight, ArrowDownLeft, RotateCcw } from "lucide-react";

const sampleTransactions = [
  {
    id: "TXN-5001",
    orderId: "ORD-1234",
    type: "payment",
    from: "Kevin L.",
    to: "Escrow",
    amount: "2.500.000",
    method: "QRIS",
    status: "held",
    date: "2026-02-24 14:30",
  },
  {
    id: "TXN-5002",
    orderId: "ORD-1189",
    type: "payment",
    from: "Dini W.",
    to: "Escrow",
    amount: "700.000",
    method: "Bank Transfer",
    status: "held",
    date: "2026-02-23 10:15",
  },
  {
    id: "TXN-5003",
    orderId: "ORD-1102",
    type: "release",
    from: "Escrow",
    to: "Budi P.",
    amount: "4.275.000",
    method: "—",
    status: "completed",
    date: "2026-02-23 16:00",
  },
  {
    id: "TXN-5004",
    orderId: "ORD-1102",
    type: "fee",
    from: "Escrow",
    to: "Platform",
    amount: "225.000",
    method: "—",
    status: "completed",
    date: "2026-02-23 16:00",
  },
  {
    id: "TXN-5005",
    orderId: "ORD-1098",
    type: "refund",
    from: "Escrow",
    to: "Rina S.",
    amount: "450.000",
    method: "—",
    status: "completed",
    date: "2026-02-22 09:45",
  },
];

const typeConfig: Record<
  string,
  { label: string; icon: React.ElementType; color: string }
> = {
  payment: {
    label: "Payment",
    icon: ArrowDownLeft,
    color: "text-brand",
  },
  release: {
    label: "Release",
    icon: ArrowUpRight,
    color: "text-success",
  },
  refund: {
    label: "Refund",
    icon: RotateCcw,
    color: "text-warning",
  },
  fee: {
    label: "Platform Fee",
    icon: ArrowUpRight,
    color: "text-brand-accent",
  },
};

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-muted text-muted-foreground" },
  held: { label: "Held in Escrow", color: "bg-warning/10 text-warning" },
  completed: { label: "Completed", color: "bg-success/10 text-success" },
  failed: { label: "Failed", color: "bg-danger/10 text-danger" },
};

export default function AdminTransactionsPage() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = sampleTransactions.filter((t) => {
    const matchSearch =
      t.id.toLowerCase().includes(search.toLowerCase()) ||
      t.orderId.toLowerCase().includes(search.toLowerCase());
    const matchType = typeFilter === "all" || t.type === typeFilter;
    return matchSearch && matchType;
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Transactions
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Riwayat semua transaksi keuangan di platform
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari transaction atau order ID..."
            className="pl-10 h-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-44 h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Tipe</SelectItem>
            <SelectItem value="payment">Payment</SelectItem>
            <SelectItem value="release">Release</SelectItem>
            <SelectItem value="refund">Refund</SelectItem>
            <SelectItem value="fee">Platform Fee</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left font-medium text-muted-foreground px-5 py-3">
                  Transaction
                </th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3">
                  Type
                </th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden md:table-cell">
                  From → To
                </th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden lg:table-cell">
                  Method
                </th>
                <th className="text-right font-medium text-muted-foreground px-5 py-3">
                  Amount
                </th>
                <th className="text-center font-medium text-muted-foreground px-5 py-3">
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((txn, i) => {
                const type = typeConfig[txn.type];
                const status = statusConfig[txn.status];
                const TypeIcon = type.icon;
                return (
                  <tr
                    key={txn.id}
                    className={`border-b border-border/50 hover:bg-muted/20 transition-colors ${
                      i === filtered.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-foreground">{txn.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {txn.orderId} · {txn.date}
                      </p>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1.5">
                        <TypeIcon className={`w-3.5 h-3.5 ${type.color}`} />
                        <span className={`text-xs font-medium ${type.color}`}>
                          {type.label}
                        </span>
                      </div>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted-foreground hidden md:table-cell">
                      <span className="text-foreground font-medium">
                        {txn.from}
                      </span>
                      {" → "}
                      <span className="text-foreground font-medium">
                        {txn.to}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-xs text-muted-foreground hidden lg:table-cell">
                      {txn.method}
                    </td>
                    <td className="px-5 py-4 text-right font-medium text-foreground">
                      Rp {txn.amount}
                    </td>
                    <td className="px-5 py-4 text-center">
                      <Badge
                        variant="secondary"
                        className={`text-[10px] border-0 ${status.color}`}
                      >
                        {status.label}
                      </Badge>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
