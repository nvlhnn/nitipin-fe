import {
  Shield,
  MessageSquare,
  Star,
  Wallet,
  Globe,
  Bell,
} from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Escrow Payment",
    description:
      "Dana ditahan aman sampai barang diterima. Tidak ada risiko kehilangan uang.",
  },
  {
    icon: MessageSquare,
    title: "Chat Real-time",
    description:
      "Komunikasi langsung dengan traveler. Kirim foto, negosiasi harga, dan track pesanan.",
  },
  {
    icon: Star,
    title: "Rating & Review",
    description:
      "Sistem rating dua arah. Lihat reputasi traveler sebelum bertransaksi.",
  },
  {
    icon: Wallet,
    title: "Wallet Terintegrasi",
    description:
      "Terima pembayaran langsung ke wallet. Cairkan kapan saja ke rekening bank.",
  },
  {
    icon: Globe,
    title: "Two-Way Marketplace",
    description:
      "Beli ATAU jual jasa jastip. Satu akun, dua peran — jadi Requester atau Provider.",
  },
  {
    icon: Bell,
    title: "Notifikasi Lengkap",
    description:
      "Dapat alert saat ada trip ke destinasi favorit, update pesanan, dan pesan baru.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="fitur"
      className="py-20 md:py-28 bg-gradient-to-b from-muted/30 to-background"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Fitur
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Semua yang Kamu Butuhkan
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Didesain untuk keamanan, kenyamanan, dan kepercayaan di setiap
            transaksi.
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative bg-card rounded-2xl border border-border/80 p-6 hover:shadow-xl hover:shadow-brand/5 hover:border-brand/20 transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center group-hover:bg-brand group-hover:text-white transition-colors duration-300">
                <feature.icon className="w-6 h-6 text-brand group-hover:text-white transition-colors duration-300" />
              </div>

              {/* Content */}
              <h3 className="mt-4 text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover glow */}
              <div className="absolute inset-0 -z-10 rounded-2xl bg-brand/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
