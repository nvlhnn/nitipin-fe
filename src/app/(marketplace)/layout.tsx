"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { NotificationDropdown } from "@/components/notification-dropdown";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Plane,
  Search,
  Bell,
  ShoppingBag,
  User,
  Settings,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from "lucide-react";

const categories = [
  { label: "Semua", href: "/explore" },
  { label: "Fashion", href: "/explore?cat=fashion" },
  { label: "Electronics", href: "/explore?cat=electronics" },
  { label: "Cosmetics", href: "/explore?cat=cosmetics" },
  { label: "Skincare", href: "/explore?cat=skincare" },
  { label: "K-Pop", href: "/explore?cat=kpop" },
  { label: "Food & Snacks", href: "/explore?cat=food" },
  { label: "Toys", href: "/explore?cat=toys" },
  { label: "Accessories", href: "/explore?cat=accessories" },
];

export default function MarketplaceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [searchQuery, setSearchQuery] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar — brand color */}
      <div className="bg-brand">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-8 text-[11px] text-white/70">
            <div className="hidden sm:flex items-center gap-4">
              <Link href="/" className="hover:text-white transition-colors">
                Tentang Nitipin
              </Link>
              <span>|</span>
              <Link href="/explore" className="hover:text-white transition-colors">
                Bantuan
              </Link>
            </div>
            <div className="flex items-center gap-4 ml-auto">
              <Link
                href="/dashboard"
                className="hover:text-white transition-colors flex items-center gap-1"
              >
                <LayoutDashboard className="w-3 h-3" />
                Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <header className="sticky top-0 z-50 bg-brand shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4 h-14 sm:h-16">
            {/* Logo */}
            <Link
              href="/explore"
              className="flex items-center gap-2 shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                <Plane className="w-4 h-4 text-white -rotate-45" />
              </div>
              <span className="hidden sm:block text-lg font-bold text-white tracking-tight">
                Nitipin
              </span>
            </Link>

            {/* Search bar */}
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Input
                  placeholder="Cari barang, trip, atau destinasi..."
                  className="h-10 bg-white border-0 pl-4 pr-12 rounded-lg text-sm placeholder:text-muted-foreground"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button className="absolute right-0 top-0 h-10 w-11 bg-brand-dark hover:bg-brand-dark/90 rounded-r-lg flex items-center justify-center transition-colors">
                  <Search className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Right actions */}
            <div className="flex items-center gap-2 ml-auto">
              {/* Notifications */}
              <NotificationDropdown />

              {/* Theme */}
              <ThemeToggle />

              {/* User */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 rounded-lg p-1.5 hover:bg-white/10 transition-colors">
                    <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                      <span className="text-xs font-semibold text-white leading-none">N</span>
                    </div>
                    <span className="hidden sm:block text-sm font-medium text-white leading-none">
                      Naufal
                    </span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard">
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/orders">
                      <ShoppingBag className="w-4 h-4 mr-2" />
                      Pesanan Saya
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile/naufal-h">
                      <User className="w-4 h-4 mr-2" />
                      Profil Saya
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard/settings">
                      <Settings className="w-4 h-4 mr-2" />
                      Pengaturan
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="text-danger">
                    <Link href="/login">
                      <LogOut className="w-4 h-4 mr-2" />
                      Keluar
                    </Link>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Mobile menu */}
              <button
                className="sm:hidden p-1.5 text-white/70 hover:text-white"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5" />
                ) : (
                  <Menu className="w-5 h-5" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Category bar */}
        <div className="border-t border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none py-2 -mx-1">
              {categories.map((cat) => {
                const isActive =
                  cat.href === "/explore"
                    ? pathname === "/explore" &&
                      !new URLSearchParams(
                        typeof window !== "undefined"
                          ? window.location.search
                          : ""
                      ).get("cat")
                    : false;
                return (
                  <Link
                    key={cat.label}
                    href={cat.href}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-white text-brand"
                        : "text-white/70 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {cat.label}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Page content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t border-border bg-card mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:justify-between sm:gap-4">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center">
                <Plane className="w-3.5 h-3.5 text-white -rotate-45" />
              </div>
              <span className="text-sm font-bold text-foreground">
                Nitipin
              </span>
            </div>
            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-center sm:flex sm:items-center sm:gap-6 text-xs text-muted-foreground">
              <Link href="/" className="hover:text-foreground">
                Tentang
              </Link>
              <Link href="/explore" className="hover:text-foreground">
                Syarat & Ketentuan
              </Link>
              <Link href="/explore" className="hover:text-foreground">
                Kebijakan Privasi
              </Link>
              <Link href="/explore" className="hover:text-foreground">
                Bantuan
              </Link>
            </div>
            <p className="text-xs text-muted-foreground">
              © 2026 Nitipin
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
