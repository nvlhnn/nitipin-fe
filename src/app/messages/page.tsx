"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { messagesApi } from "@/lib/api/messages";
import { ordersApi } from "@/lib/api/orders";
import { useAuthStore } from "@/lib/stores/auth-store";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { ChatMessage, Order } from "@/lib/types";
import { ArrowLeft, MessageCircle, Send } from "lucide-react";
import toast from "react-hot-toast";

type ActiveConversation =
  | { kind: "order"; id: string }
  | { kind: "offer"; id: string }
  | null;

function formatTime(isoDate: string): string {
  return new Date(isoDate).toLocaleString("id-ID", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function MessagesPageContent() {
  const searchParams = useSearchParams();
  const { user } = useAuthStore();

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [recentOrders, setRecentOrders] = useState<Order[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [sending, setSending] = useState(false);
  const [text, setText] = useState("");

  const activeConversation = useMemo<ActiveConversation>(() => {
    const orderId = searchParams.get("orderId");
    if (orderId) {
      return { kind: "order", id: orderId };
    }

    const offerId = searchParams.get("offerId");
    if (offerId) {
      return { kind: "offer", id: offerId };
    }

    return null;
  }, [searchParams]);

  useEffect(() => {
    setLoadingOrders(true);
    ordersApi
      .getMine({ per_page: 20 })
      .then((res) => setRecentOrders(res.data))
      .catch((error: unknown) => {
        toast.error(getErrorMessage(error, "Gagal memuat daftar percakapan"));
      })
      .finally(() => setLoadingOrders(false));
  }, []);

  useEffect(() => {
    if (!activeConversation) {
      setMessages([]);
      return;
    }

    setLoadingMessages(true);

    const load = async () => {
      try {
        if (activeConversation.kind === "order") {
          const result = await messagesApi.getOrderMessages(activeConversation.id, 1, 100);
          setMessages(result.data);
          await messagesApi.markOrderMessagesRead(activeConversation.id).catch(() => undefined);
          return;
        }

        const result = await messagesApi.getOfferMessages(activeConversation.id, 1, 100);
        setMessages(result.data);
      } catch (error: unknown) {
        toast.error(getErrorMessage(error, "Gagal memuat pesan"));
      } finally {
        setLoadingMessages(false);
      }
    };

    load();
  }, [activeConversation]);

  const handleSend = async () => {
    if (!activeConversation || sending) {
      return;
    }

    const payload = text.trim();
    if (!payload) {
      return;
    }

    setSending(true);
    try {
      const sent =
        activeConversation.kind === "order"
          ? await messagesApi.sendOrderMessage(activeConversation.id, { content: payload })
          : await messagesApi.sendOfferMessage(activeConversation.id, { content: payload });

      setMessages((prev) => [...prev, sent]);
      setText("");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Gagal mengirim pesan"));
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground">Messages</h1>
          <p className="text-sm text-muted-foreground mt-1">Chat dengan requester/traveler dari offer atau order aktif.</p>
        </div>
        <Link href="/dashboard">
          <Button variant="outline" className="gap-2">
            <ArrowLeft className="w-4 h-4" />
            Dashboard
          </Button>
        </Link>
      </div>

      {!activeConversation && (
        <section className="rounded-2xl border border-border bg-card p-5">
          <h2 className="font-semibold text-foreground mb-3">Pilih percakapan dari order</h2>
          {loadingOrders ? (
            <p className="text-sm text-muted-foreground">Memuat percakapan...</p>
          ) : recentOrders.length === 0 ? (
            <p className="text-sm text-muted-foreground">Belum ada order aktif untuk chat.</p>
          ) : (
            <div className="space-y-2">
              {recentOrders.map((order) => (
                <Link
                  key={order.id}
                  href={`/messages?orderId=${order.id}`}
                  className="block rounded-xl border border-border px-4 py-3 hover:border-brand/30 hover:bg-brand/5 transition-colors"
                >
                  <p className="text-sm font-medium text-foreground">{order.product_name}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">Order ID: {order.id.slice(0, 8)}...</p>
                </Link>
              ))}
            </div>
          )}
        </section>
      )}

      {activeConversation && (
        <section className="rounded-2xl border border-border bg-card overflow-hidden">
          <div className="px-4 py-3 border-b border-border bg-muted/30">
            <p className="text-sm font-medium text-foreground">
              {activeConversation.kind === "order" ? "Order Chat" : "Offer Chat"}
            </p>
            <p className="text-xs text-muted-foreground">ID: {activeConversation.id}</p>
          </div>

          <div className="h-[420px] overflow-y-auto p-4 space-y-3 bg-background/60">
            {loadingMessages ? (
              <p className="text-sm text-muted-foreground">Memuat pesan...</p>
            ) : messages.length === 0 ? (
              <div className="h-full grid place-items-center text-center text-muted-foreground">
                <div>
                  <MessageCircle className="w-8 h-8 mx-auto opacity-40" />
                  <p className="mt-2 text-sm">Belum ada pesan. Mulai percakapan sekarang.</p>
                </div>
              </div>
            ) : (
              messages.map((message) => {
                const mine = user?.id === message.sender_id;

                return (
                  <div key={message.id} className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 ${
                        mine
                          ? "bg-brand text-white rounded-br-md"
                          : "bg-muted text-foreground rounded-bl-md"
                      }`}
                    >
                      <p className="text-sm whitespace-pre-wrap break-words">{message.content || "(tanpa teks)"}</p>
                      <p className={`mt-1 text-[10px] ${mine ? "text-white/80" : "text-muted-foreground"}`}>
                        {formatTime(message.created_at)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <div className="p-3 border-t border-border bg-card flex items-center gap-2">
            <Input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void handleSend();
                }
              }}
              placeholder="Ketik pesan..."
              disabled={sending}
            />
            <Button onClick={() => void handleSend()} disabled={sending || text.trim().length === 0} className="gap-1.5">
              <Send className="w-4 h-4" />
              Kirim
            </Button>
          </div>
        </section>
      )}
    </div>
  );
}

export default function MessagesPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-sm text-muted-foreground">
          Memuat messages...
        </div>
      }
    >
      <MessagesPageContent />
    </Suspense>
  );
}
