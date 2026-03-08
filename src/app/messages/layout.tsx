"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Plane, Bell } from "lucide-react";

export default function MessagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Minimal header */}
      <header className="h-14 border-b border-border bg-card shrink-0 px-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Dashboard</span>
          </Link>
          <div className="w-px h-5 bg-border" />
          <Link href="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center">
              <Plane className="w-3.5 h-3.5 text-white -rotate-45" />
            </div>
            <span className="text-sm font-bold text-foreground">Nitipin</span>
          </Link>
        </div>
        <div className="flex items-center gap-3">
          <button className="relative w-8 h-8 rounded-lg flex items-center justify-center hover:bg-muted/50 transition-colors">
            <Bell className="w-4 h-4 text-muted-foreground" />
            <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-destructive rounded-full" />
          </button>
          <div className="w-8 h-8 rounded-full bg-brand flex items-center justify-center text-xs font-bold text-white">
            N
          </div>
        </div>
      </header>

      {/* Full-height content */}
      <main className="flex-1 min-h-0">{children}</main>
    </div>
  );
}
