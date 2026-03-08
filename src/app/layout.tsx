import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Nitipin — Nitip Tanpa Ribet",
  description:
    "Platform jastip terpercaya. Titip beli barang dari luar negeri lewat traveler terverifikasi. Aman, mudah, dan transparan.",
  keywords: [
    "jastip",
    "titip beli",
    "personal shopper",
    "beli dari luar negeri",
    "nitipin",
    "marketplace jastip",
  ],
  authors: [{ name: "Nitipin" }],
  openGraph: {
    title: "Nitipin — Nitip Tanpa Ribet",
    description:
      "Platform jastip terpercaya. Titip beli barang dari luar negeri lewat traveler terverifikasi.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={inter.variable} suppressHydrationWarning>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}

