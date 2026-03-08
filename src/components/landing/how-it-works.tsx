import {
  Search,
  Handshake,
  CreditCard,
  Package,
} from "lucide-react";

const steps = [
  {
    icon: Search,
    step: "01",
    title: "Temukan Trip",
    description:
      "Cari traveler yang akan ke negara tujuanmu, atau posting barang yang kamu inginkan di Request Board.",
    color: "brand",
  },
  {
    icon: Handshake,
    step: "02",
    title: "Negosiasi & Deal",
    description:
      "Kirim offer, negosiasi harga via chat, dan sepakati detail pesanan sebelum transaksi.",
    color: "brand-accent",
  },
  {
    icon: CreditCard,
    step: "03",
    title: "Bayar dengan Aman",
    description:
      "Bayar via QRIS, transfer bank, atau e-wallet. Dana ditahan di escrow sampai barang diterima.",
    color: "success",
  },
  {
    icon: Package,
    step: "04",
    title: "Terima Barang",
    description:
      "Traveler belikan barangmu, kirim bukti pembelian, dan kirim ke alamatmu. Konfirmasi & selesai!",
    color: "warning",
  },
] as const;

const colorMap = {
  brand: {
    bg: "bg-brand/10",
    text: "text-brand",
    line: "bg-brand",
  },
  "brand-accent": {
    bg: "bg-brand-accent/10",
    text: "text-brand-accent",
    line: "bg-brand-accent",
  },
  success: {
    bg: "bg-success/10",
    text: "text-success",
    line: "bg-success",
  },
  warning: {
    bg: "bg-warning/10",
    text: "text-warning",
    line: "bg-warning",
  },
} as const;

export function HowItWorks() {
  return (
    <section id="cara-kerja" className="py-20 md:py-28 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-brand uppercase tracking-widest mb-3">
            Cara Kerja
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
            Empat Langkah Simpel
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Dari request sampai barang di tangan, semuanya transparan dan aman.
          </p>
        </div>

        {/* Steps */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
          {steps.map((step, i) => {
            const colors = colorMap[step.color];
            return (
              <div key={step.step} className="relative group">
                {/* Connector line (desktop) */}
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-[60%] w-[calc(100%-20%)] h-[2px] bg-border">
                    <div
                      className={`h-full ${colors.line} w-0 group-hover:w-full transition-all duration-700`}
                    />
                  </div>
                )}

                <div className="text-center">
                  {/* Icon */}
                  <div
                    className={`w-20 h-20 mx-auto rounded-2xl ${colors.bg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <step.icon className={`w-8 h-8 ${colors.text}`} />
                  </div>

                  {/* Step number */}
                  <div
                    className={`mt-4 text-xs font-bold ${colors.text} uppercase tracking-widest`}
                  >
                    Step {step.step}
                  </div>

                  {/* Title */}
                  <h3 className="mt-2 text-lg font-semibold text-foreground">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
