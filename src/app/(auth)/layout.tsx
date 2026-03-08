import Link from "next/link";
import { Plane } from "lucide-react";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex">
      {/* Left panel — brand */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-brand via-brand-dark to-brand relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/3" />
        <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-brand-accent/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Plane className="w-5 h-5 text-white -rotate-45" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Nitipin
            </span>
          </Link>

          {/* Center content */}
          <div className="max-w-md">
            <h1 className="text-4xl font-bold text-white leading-tight tracking-tight">
              Nitip Beli Barang
              <br />
              <span className="text-brand-accent">Dari Mana Saja</span>
            </h1>
            <p className="mt-5 text-white/70 text-lg leading-relaxed">
              Hubungkan dengan traveler terpercaya di seluruh dunia. Aman,
              transparan, dan tanpa ribet.
            </p>

            {/* Value props */}
            <div className="mt-10 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <span className="text-sm">🔒</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Escrow Payment</p>
                  <p className="text-xs text-white/50">Dana aman sampai barang diterima</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <span className="text-sm">✓</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Traveler Terverifikasi</p>
                  <p className="text-xs text-white/50">Profil dan identitas terverifikasi</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <span className="text-sm">💬</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-white">Chat Real-time</p>
                  <p className="text-xs text-white/50">Komunikasi langsung tanpa ribet</p>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom */}
          <p className="text-xs text-white/30">
            © 2026 Nitipin. All rights reserved.
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-10 bg-background">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
