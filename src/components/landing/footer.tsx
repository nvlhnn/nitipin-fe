import Link from "next/link";
import { Plane } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export function Footer() {
  return (
    <footer className="bg-slate-900 text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-brand flex items-center justify-center">
                <Plane className="w-4 h-4 text-white -rotate-45" />
              </div>
              <span className="text-lg font-bold text-white">Nitipin</span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              Platform jastip terpercaya #1 di Indonesia. Titip beli barang dari
              luar negeri dengan aman dan transparan.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Platform</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Browse Trips
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Request Board
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard/trips/create"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Jadi Traveler
                </Link>
              </li>
              <li>
                <a
                  href="#cara-kerja"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Cara Kerja
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">
              Perusahaan
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#testimoni"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Tentang Kami
                </a>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Karier
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Kontak
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Syarat &amp; Ketentuan
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Kebijakan Privasi
                </Link>
              </li>
              <li>
                <Link
                  href="/explore"
                  className="text-sm text-white/60 hover:text-white transition-colors"
                >
                  Pusat Bantuan
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © 2026 Nitipin. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Instagram
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              Twitter
            </a>
            <a
              href="https://tiktok.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-white/40 hover:text-white/70 transition-colors"
            >
              TikTok
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
