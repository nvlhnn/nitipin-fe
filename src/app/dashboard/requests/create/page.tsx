"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ArrowLeft, ArrowRight, Globe, Home, ImagePlus } from "lucide-react";
import {
  INTERNATIONAL_COUNTRIES,
  DOMESTIC_CITIES,
} from "@/lib/constants/destinations";
import { requestsApi } from "@/lib/api/requests";
import { getErrorMessage } from "@/lib/utils/error-message";
import toast from "react-hot-toast";

export default function CreateRequestPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [tripType, setTripType] = useState<"international" | "domestic">(
    "international"
  );
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [productName, setProductName] = useState("");
  const [notes, setNotes] = useState("");
  const [category, setCategory] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [maxBudget, setMaxBudget] = useState("");
  const [deadline, setDeadline] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const parsedBudget = Number.parseInt(maxBudget, 10);
      if (!Number.isInteger(parsedBudget) || parsedBudget <= 0) {
        toast.error("Budget harus berupa angka positif");
        return;
      }

      const parsedQuantity = Number.parseInt(quantity, 10);
      if (!Number.isInteger(parsedQuantity) || parsedQuantity <= 0) {
        toast.error("Jumlah barang harus berupa angka positif");
        return;
      }

      const countryName =
        tripType === "international"
          ? INTERNATIONAL_COUNTRIES.find((c) => c.code === selectedCountry)
              ?.name || selectedCountry
          : "Indonesia";

      await requestsApi.create({
        product_name: productName,
        notes: notes || undefined,
        destination_country: countryName,
        destination_city: selectedCity || undefined,
        max_budget: parsedBudget,
        quantity: parsedQuantity,
        category,
        deadline: deadline || undefined,
      });
      toast.success("Request berhasil diposting!");
      router.push("/dashboard/requests");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Gagal membuat request. Coba lagi."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/requests"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </Link>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Post Request Baru
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Jelaskan barang yang kamu inginkan, traveler akan mengirim offer
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Trip Type */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            🌍 Tipe Request
          </h2>
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setTripType("international")}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                tripType === "international"
                  ? "border-brand bg-brand/5 text-brand"
                  : "border-border bg-card text-muted-foreground hover:border-brand/30"
              }`}
            >
              <Globe className="w-4 h-4" />
              Internasional
            </button>
            <button
              type="button"
              onClick={() => setTripType("domestic")}
              className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all text-sm font-medium ${
                tripType === "domestic"
                  ? "border-brand bg-brand/5 text-brand"
                  : "border-border bg-card text-muted-foreground hover:border-brand/30"
              }`}
            >
              <Home className="w-4 h-4" />
              Domestik
            </button>
          </div>
        </div>

        {/* Item details */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            🛍️ Detail Barang
          </h2>

          <div className="space-y-2">
            <Label htmlFor="itemName" className="text-sm">
              Nama barang
            </Label>
            <Input
              id="itemName"
              placeholder={
                tripType === "international"
                  ? "Contoh: Nike Air Max 90, iPhone 16 Pro"
                  : "Contoh: Pie Susu Bali, Bakpia Pathuk"
              }
              required
              className="h-11"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm">
              Deskripsi
            </Label>
            <Textarea
              id="description"
              placeholder="Jelaskan detail barang yang kamu mau: ukuran, warna, varian, link toko, dll."
              className="min-h-[100px] resize-none"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="category" className="text-sm">
                Kategori
              </Label>
              <Select required onValueChange={(v) => setCategory(v)}>
                <SelectTrigger id="category" className="h-11">
                  <SelectValue placeholder="Pilih kategori" />
                </SelectTrigger>
                <SelectContent>
                  {tripType === "international" ? (
                    <>
                      <SelectItem value="fashion">Fashion</SelectItem>
                      <SelectItem value="electronics">Electronics</SelectItem>
                      <SelectItem value="cosmetics">Cosmetics</SelectItem>
                      <SelectItem value="food">Food & Snacks</SelectItem>
                      <SelectItem value="toys">Toys</SelectItem>
                      <SelectItem value="health">Kesehatan</SelectItem>
                      <SelectItem value="gaming">Gaming</SelectItem>
                      <SelectItem value="jewelry">Aksesoris & Perhiasan</SelectItem>
                      <SelectItem value="other">Other</SelectItem>
                    </>
                  ) : (
                    <>
                      <SelectItem value="food">Makanan & Oleh-oleh</SelectItem>
                      <SelectItem value="fashion">Fashion & Batik</SelectItem>
                      <SelectItem value="home">Kerajinan</SelectItem>
                      <SelectItem value="other">Lainnya</SelectItem>
                    </>
                  )}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="qty" className="text-sm">
                Jumlah
              </Label>
              <Input
                id="qty"
                type="number"
                placeholder="1"
                required
                className="h-11"
                min={1}
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Destination & Budget */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            📍 Asal Barang & Budget
          </h2>

          {tripType === "international" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="country" className="text-sm">
                  Negara asal barang
                </Label>
                <Select
                  required
                  onValueChange={(v) => setSelectedCountry(v)}
                >
                  <SelectTrigger id="country" className="h-11">
                    <SelectValue placeholder="Dari negara mana?" />
                  </SelectTrigger>
                  <SelectContent>
                    {INTERNATIONAL_COUNTRIES.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </SelectItem>
                    ))}
                    <SelectItem value="any">🌍 Mana saja</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="city" className="text-sm">
                  Kota (opsional)
                </Label>
                {selectedCountry &&
                selectedCountry !== "any" &&
                INTERNATIONAL_COUNTRIES.find(
                  (c) => c.code === selectedCountry
                )?.cities.length ? (
                  <Select onValueChange={(v) => setSelectedCity(v)}>
                    <SelectTrigger id="city" className="h-11">
                      <SelectValue placeholder="Pilih kota" />
                    </SelectTrigger>
                    <SelectContent>
                      {INTERNATIONAL_COUNTRIES.find(
                        (c) => c.code === selectedCountry
                      )!.cities.map((city) => (
                        <SelectItem key={city} value={city}>
                          {city}
                        </SelectItem>
                      ))}
                      <SelectItem value="any">Kota mana saja</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id="city"
                    placeholder={
                      selectedCountry
                        ? "Ketik nama kota"
                        : "Pilih negara dulu"
                    }
                    className="h-11"
                    disabled={!selectedCountry}
                    onChange={(e) => setSelectedCity(e.target.value)}
                  />
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fromCity" className="text-sm">
                  Dari kota
                </Label>
                <Select required onValueChange={(v) => setSelectedCountry(v)}>
                  <SelectTrigger id="fromCity" className="h-11">
                    <SelectValue placeholder="Barang dari kota mana?" />
                  </SelectTrigger>
                  <SelectContent>
                    {DOMESTIC_CITIES.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.icon} {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="toCity" className="text-sm">
                  Kirim ke kota
                </Label>
                <Select required onValueChange={(v) => setSelectedCity(v)}>
                  <SelectTrigger id="toCity" className="h-11">
                    <SelectValue placeholder="Kamu di kota mana?" />
                  </SelectTrigger>
                  <SelectContent>
                    {DOMESTIC_CITIES.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.icon} {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="budget" className="text-sm">
                Budget per item (Rp)
              </Label>
              <Input
                id="budget"
                type="number"
                placeholder={
                  tripType === "international" ? "500000" : "100000"
                }
                required
                className="h-11"
                min={0}
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Perkiraan harga barang + jasa
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="deadline" className="text-sm">
                Butuh sebelum
              </Label>
              <Input
                id="deadline"
                type="date"
                className="h-11"
                value={deadline}
                onChange={(e) => setDeadline(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Opsional — kapan barang harus sampai
              </p>
            </div>
          </div>
        </div>

        {/* Photo reference */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            📸 Foto Referensi
          </h2>
          <p className="text-xs text-muted-foreground">
            Upload foto barang yang kamu mau (opsional, maks 3 foto)
          </p>
          <div className="flex gap-3">
            {[1, 2, 3].map((i) => (
              <button
                key={i}
                type="button"
                className="w-24 h-24 rounded-xl border-2 border-dashed border-border bg-muted/30 hover:border-brand/30 hover:bg-brand/5 transition-all flex flex-col items-center justify-center gap-1"
              >
                <ImagePlus className="w-5 h-5 text-muted-foreground" />
                <span className="text-[10px] text-muted-foreground">
                  Upload
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between pt-2 pb-6">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.back()}
          >
            Batal
          </Button>
          <Button
            type="submit"
            className="bg-brand hover:bg-brand-dark text-white font-semibold px-8"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Post Request
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
