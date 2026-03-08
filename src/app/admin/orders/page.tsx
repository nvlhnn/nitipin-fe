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
import { Search, ArrowRight } from "lucide-react";

const sampleOrders = [
  {
    id: "ORD-1234",
    item: "Nike Air Max 90",
    requester: "Kevin L.",
    provider: "Naufal H.",
    amount: "2.500.000",
    status: "paid",
    date: "2026-02-24",
  },
  {
    id: "ORD-1189",
    item: "Laneige Water Sleeping Mask x2",
    requester: "Dini W.",
    provider: "Sari M.",
    amount: "700.000",
    status: "shipped",
    date: "2026-02-23",
  },
  {
    id: "ORD-1102",
    item: "Nintendo Switch OLED",
    requester: "Andi R.",
    provider: "Budi P.",
    amount: "4.500.000",
    status: "completed",
    date: "2026-02-20",
  },
  {
    id: "ORD-1098",
    item: "Uniqlo T-Shirt x3",
    requester: "Rina S.",
    provider: "Naufal H.",
    amount: "450.000",
    status: "disputed",
    date: "2026-02-19",
  },
];

const statusConfig: Record<string, { label: string; color: string }> = {
  pending: { label: "Pending", color: "bg-muted text-muted-foreground" },
  paid: { label: "Paid", color: "bg-brand/10 text-brand" },
  shipped: { label: "Shipped", color: "bg-warning/10 text-warning" },
  completed: { label: "Completed", color: "bg-success/10 text-success" },
  disputed: { label: "Disputed", color: "bg-danger/10 text-danger" },
  cancelled: { label: "Cancelled", color: "bg-muted text-muted-foreground" },
};

export default function AdminOrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const filtered = sampleOrders.filter((o) => {
    const matchSearch =
      o.id.toLowerCase().includes(search.toLowerCase()) ||
      o.item.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "all" || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Orders
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Monitor semua pesanan di platform
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari order ID atau item..."
            className="pl-10 h-10"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 h-10">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="shipped">Shipped</SelectItem>
            <SelectItem value="completed">Completed</SelectItem>
            <SelectItem value="disputed">Disputed</SelectItem>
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
                  Order
                </th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden sm:table-cell">
                  Item
                </th>
                <th className="text-left font-medium text-muted-foreground px-5 py-3 hidden lg:table-cell">
                  Requester → Provider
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
              {filtered.map((order, i) => {
                const status = statusConfig[order.status];
                return (
                  <tr
                    key={order.id}
                    className={`border-b border-border/50 hover:bg-muted/20 transition-colors cursor-pointer ${
                      i === filtered.length - 1 ? "border-b-0" : ""
                    }`}
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-foreground">{order.id}</p>
                      <p className="text-xs text-muted-foreground">
                        {order.date}
                      </p>
                    </td>
                    <td className="px-5 py-4 text-foreground hidden sm:table-cell">
                      {order.item}
                    </td>
                    <td className="px-5 py-4 text-xs text-muted-foreground hidden lg:table-cell">
                      <span className="text-foreground font-medium">
                        {order.requester}
                      </span>
                      <ArrowRight className="w-3 h-3 inline mx-1" />
                      <span className="text-foreground font-medium">
                        {order.provider}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-right font-medium text-foreground">
                      Rp {order.amount}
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
