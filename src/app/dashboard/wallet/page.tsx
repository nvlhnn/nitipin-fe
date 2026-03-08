"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Wallet as WalletIcon,
  ArrowUpRight,
  ArrowDownLeft,
  History,
  TrendingUp,
  ShieldCheck,
  Plus,
  Minus,
  RefreshCw,
  Loader2,
} from "lucide-react";
import { walletApi } from "@/lib/api/wallet";
import { getWalletTxConfig } from "@/lib/constants/status-maps";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { Wallet, WalletTransaction } from "@/lib/types";
import toast from "react-hot-toast";

export default function WalletPage() {
  const [wallet, setWallet] = useState<Wallet | null>(null);
  const [transactions, setTransactions] = useState<WalletTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      walletApi.getBalance(),
      walletApi.getTransactions(),
    ])
      .then(([w, txRes]) => {
        setWallet(w);
        setTransactions(txRes.data);
      })
      .catch((error: unknown) => {
        toast.error(getErrorMessage(error, "Gagal memuat data wallet"));
      })
      .finally(() => setLoading(false));
  }, []);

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

  const balance = wallet?.balance ?? 0;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h1 className="text-xl md:text-2xl font-bold text-foreground tracking-tight">
          Wallet
        </h1>
        <p className="mt-0.5 text-xs md:text-sm text-muted-foreground">
          Kelola saldo dan riwayat transaksi
        </p>
      </div>

      {/* Balance card */}
      <div className="rounded-xl bg-gradient-to-br from-brand via-brand-dark to-brand p-4 md:p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
        <p className="text-xs md:text-sm text-white/70">Saldo Tersedia</p>
        <p className="text-2xl md:text-3xl font-bold mt-0.5 tracking-tight">Rp {formatPrice(balance)}</p>
        <div className="mt-4 md:mt-6 flex gap-2 md:gap-3">
          <Button
            size="sm"
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs"
          >
            <ArrowUpRight className="w-3 h-3 mr-1" />
            Tarik Dana
          </Button>
          <Button
            size="sm"
            className="bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs"
          >
            <ArrowDownLeft className="w-3 h-3 mr-1" />
            Top Up
          </Button>
        </div>
      </div>

      {/* Transaction history */}
      <div className="mt-6 md:mt-8">
        <h2 className="text-base md:text-lg font-semibold text-foreground flex items-center gap-2 mb-3 md:mb-4">
          <History className="w-4 h-4 md:w-5 md:h-5 text-muted-foreground" />
          Riwayat Transaksi
        </h2>

        {transactions.length === 0 && (
          <div className="text-center py-12">
            <WalletIcon className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <h3 className="font-semibold text-foreground mb-1">Belum ada transaksi</h3>
            <p className="text-sm text-muted-foreground">
              Transaksi akan muncul di sini setelah ada aktivitas.
            </p>
          </div>
        )}

        <div className="space-y-2">
          {transactions.map((txn) => {
            const config = getWalletTxConfig(txn.type);
            return (
              <div
                key={txn.id}
                className="flex items-center gap-2.5 md:gap-3 p-3 md:p-3.5 rounded-xl border border-border bg-card hover:bg-muted/20 transition-colors"
              >
                {/* Icon */}
                <div
                  className={`w-7 h-7 md:w-9 md:h-9 rounded-lg flex items-center justify-center shrink-0 ${
                    config.displayType === "in"
                      ? "bg-success/10 text-success"
                      : config.displayType === "out"
                      ? "bg-destructive/10 text-destructive"
                      : "bg-warning/10 text-warning"
                  }`}
                >
                  {config.displayType === "in" ? (
                    <Plus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  ) : config.displayType === "out" ? (
                    <Minus className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  ) : (
                    <RefreshCw className="w-3.5 h-3.5 md:w-4 md:h-4" />
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="text-xs md:text-sm font-medium text-foreground truncate">
                      {config.label}
                    </p>
                    {txn.status === "pending" && (
                      <Badge variant="secondary" className="text-[9px] border-0 bg-warning/10 text-warning">
                        Pending
                      </Badge>
                    )}
                  </div>
                  <p className="text-[10px] md:text-xs text-muted-foreground truncate mt-0.5">
                    {txn.description || "–"}
                  </p>
                </div>

                {/* Amount & Date */}
                <div className="text-right shrink-0">
                  <p
                    className={`text-xs md:text-sm font-semibold ${
                      config.displayType === "in" || config.displayType === "refund"
                        ? "text-success"
                        : "text-destructive"
                    }`}
                  >
                    {config.sign} Rp {formatPrice(txn.amount)}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{formatDate(txn.created_at)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
