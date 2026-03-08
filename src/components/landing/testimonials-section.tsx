import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Rina S.",
    role: "Requester",
    city: "Jakarta",
    avatar: "R",
    rating: 5,
    text: "Akhirnya nemu platform jastip yang bener-bener aman. Dulu sering ghosted setelah transfer, sekarang pakai escrow jadi tenang.",
  },
  {
    name: "Fajar A.",
    role: "Provider",
    city: "Surabaya",
    avatar: "F",
    rating: 5,
    text: "Tiap kali traveling, bisa sekalian cari uang tambahan. Fee-nya jelas, pembayaran masuk ke wallet langsung setelah barang diterima.",
  },
  {
    name: "Dini W.",
    role: "Requester",
    city: "Bandung",
    avatar: "D",
    rating: 5,
    text: "Mau beli skincare Korea yang nggak ada di Indo. Tinggal post di Request Board, traveler yang ke Seoul langsung claim. Super gampang!",
  },
  {
    name: "Kevin L.",
    role: "Provider",
    city: "Medan",
    avatar: "K",
    rating: 4,
    text: "Chat system-nya enak, bisa negosiasi langsung. Plus ada bukti pembelian jadi transparansi terjaga. Recommended!",
  },
  {
    name: "Maya P.",
    role: "Requester",
    city: "Yogyakarta",
    avatar: "M",
    rating: 5,
    text: "Nitip sneakers dari Tokyo. Harga sesuai, proses cepat, dan ada tracking nomor resi. Barang sampai dalam seminggu. Love it!",
  },
  {
    name: "Andi R.",
    role: "Provider",
    city: "Bali",
    avatar: "A",
    rating: 5,
    text: "Sebagai orang yang sering ke Singapore, ini jadi side income yang lumayan. Platform-nya profesional banget.",
  },
];

export function TestimonialsSection() {
  return (
    <section id="testimoni" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Kenapa Nitipin?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Cerita yang Ingin Kami Wujudkan
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Inilah pengalaman yang kami rancang untuk para Provider dan
            Requester di Nitipin.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="group bg-card rounded-2xl border border-border/80 p-6 hover:shadow-lg hover:border-brand/20 transition-all duration-300"
            >
              {/* Stars */}
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${
                      j < t.rating
                        ? "text-warning fill-warning"
                        : "text-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              {/* Text */}
              <p className="mt-4 text-sm text-foreground leading-relaxed">
                &ldquo;{t.text}&rdquo;
              </p>

              {/* Author */}
              <div className="mt-5 flex items-center gap-3 pt-4 border-t border-border/50">
                <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-sm font-semibold text-brand">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">
                    {t.name}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {t.role} · {t.city}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
