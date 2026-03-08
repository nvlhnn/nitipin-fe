import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-20 md:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-br from-brand via-brand-dark to-brand overflow-hidden">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-60 h-60 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/3" />
          <div
            className="absolute inset-0 opacity-10"
            style={{
              backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
              backgroundSize: "24px 24px",
            }}
          />

          <div className="relative z-10 text-center py-16 px-6 md:py-20 md:px-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
              Siap Mulai Jastip
              <br />
              <span className="text-brand-accent">Tanpa Ribet?</span>
            </h2>
            <p className="mt-6 text-lg text-white/80 max-w-xl mx-auto">
              Bergabung dengan traveler dan pembeli di seluruh Indonesia.
              Daftar sekarang, langsung bisa pakai.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button
                  size="lg"
                  className="bg-white text-brand hover:bg-white/90 px-8 h-12 text-base font-semibold shadow-lg"
                >
                  Daftar Sekarang
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link
                href="/explore"
                className="inline-flex items-center justify-center rounded-md border border-white/40 bg-transparent px-8 h-12 text-base font-semibold text-white hover:bg-white/10 hover:border-white/60 transition-all"
              >
                Jelajahi Marketplace
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
