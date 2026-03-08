"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import {
  Menu,
  X,
  Plane,
} from "lucide-react";

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/80 backdrop-blur-lg border-b border-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center group-hover:bg-brand-dark transition-colors">
              <Plane className="w-5 h-5 text-white -rotate-45" />
            </div>
            <span className="text-xl font-bold text-foreground tracking-tight">
              Nitipin
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/explore"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Explore
            </Link>
            <a
              href="#cara-kerja"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Cara Kerja
            </a>
            <a
              href="#fitur"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Fitur
            </a>
            <a
              href="#testimoni"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              Kenapa Kami
            </a>
            <a
              href="#faq"
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              FAQ
            </a>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost" size="sm" className="text-sm text-muted-foreground hover:text-foreground hover:bg-muted">
                Masuk
              </Button>
            </Link>
            <Link href="/register">
              <Button
                size="sm"
                className="bg-brand hover:bg-brand-dark text-white text-sm"
              >
                Daftar
              </Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border/50 bg-card/95 backdrop-blur-lg animate-in slide-in-from-top-2 duration-200">
          <div className="px-4 py-4 space-y-3">
            <Link
              href="/explore"
              className="block text-sm font-medium text-brand hover:text-brand-dark py-2"
              onClick={() => setMobileOpen(false)}
            >
              Explore
            </Link>
            <a
              href="#cara-kerja"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileOpen(false)}
            >
              Cara Kerja
            </a>
            <a
              href="#fitur"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileOpen(false)}
            >
              Fitur
            </a>
            <a
              href="#testimoni"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileOpen(false)}
            >
              Kenapa Kami
            </a>
            <a
              href="#faq"
              className="block text-sm font-medium text-muted-foreground hover:text-foreground py-2"
              onClick={() => setMobileOpen(false)}
            >
              FAQ
            </a>
            <div className="flex flex-col gap-2 pt-2 border-t border-border/50">
              <Link href="/login">
                <Button variant="outline" size="sm" className="w-full text-sm">
                  Masuk
                </Button>
              </Link>
              <Link href="/register">
                <Button
                  size="sm"
                  className="w-full bg-brand hover:bg-brand-dark text-white text-sm"
                >
                  Daftar
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
