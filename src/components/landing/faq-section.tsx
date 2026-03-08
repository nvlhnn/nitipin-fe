"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Apa itu Nitipin?",
    a: 'Nitipin adalah platform marketplace yang menghubungkan orang yang mau beli barang dari luar negeri (Requester) dengan traveler yang sedang ke sana (Provider). Ini adalah versi digital dari budaya "jastip" di Indonesia.',
  },
  {
    q: "Apakah uang saya aman?",
    a: "Sangat aman. Kami menggunakan sistem escrow — uang kamu ditahan oleh platform dan baru dikirim ke Provider setelah kamu mengonfirmasi barang sudah diterima. Jika ada masalah, kamu bisa buka dispute.",
  },
  {
    q: "Berapa biaya menggunakan Nitipin?",
    a: "Platform memotong fee 5% dari harga yang disepakati. Selain itu, Provider bisa menentukan service fee per item. Semua biaya transparan dan ditampilkan sebelum kamu bayar.",
  },
  {
    q: "Bagaimana jika barang tidak sesuai?",
    a: "Kamu bisa membuka dispute setelah barang diterima. Tim kami akan meninjau bukti dari kedua pihak dan memutuskan apakah refund diberikan atau tidak.",
  },
  {
    q: "Apakah saya bisa jadi Provider dan Requester sekaligus?",
    a: "Tentu! Nitipin menggunakan sistem tanpa peran tetap. Satu akun bisa membuka trip (sebagai Provider) dan juga request barang (sebagai Requester) secara bersamaan.",
  },
  {
    q: "Metode pembayaran apa yang didukung?",
    a: "Kami mendukung QRIS, transfer bank (BCA, BNI, BRI, Mandiri), e-wallet (GoPay, OVO, DANA, ShopeePay), dan kartu kredit melalui Midtrans.",
  },
];

export function FAQSection() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="faq"
      className="py-20 md:py-28 bg-gradient-to-b from-muted/30 to-background"
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Pertanyaan Umum
          </h2>
        </div>

        {/* FAQ items */}
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-card rounded-xl border border-border/80 overflow-hidden transition-all duration-200 hover:border-brand/20"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
              >
                <span className="text-sm font-semibold text-foreground pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-muted-foreground shrink-0 transition-transform duration-200 ${
                    open === i ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  open === i ? "max-h-48 pb-5" : "max-h-0"
                }`}
              >
                <p className="px-5 text-sm text-muted-foreground leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
