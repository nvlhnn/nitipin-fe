"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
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
import { ArrowLeft, ArrowRight, Globe, Home } from "lucide-react";
import Link from "next/link";
import {
  INTERNATIONAL_COUNTRIES,
  DOMESTIC_CITIES,
} from "@/lib/constants/destinations";
import { CATEGORY_LABELS } from "@/lib/constants/status-maps";
import { tripsApi } from "@/lib/api/trips";
import { getErrorMessage } from "@/lib/utils/error-message";
import type { TripType } from "@/lib/types";
import toast from "react-hot-toast";

export default function CreateTripPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [tripType, setTripType] = useState<TripType>("international");
  const [selectedCountry, setSelectedCountry] = useState<string>("");
  const [selectedCity, setSelectedCity] = useState<string>("");
  const [originCity, setOriginCity] = useState<string>("");
  const [departureDate, setDepartureDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [feePerItem, setFeePerItem] = useState("");
  const [maxItems, setMaxItems] = useState("");
  const [description, setDescription] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const categoryEntries = Object.entries(CATEGORY_LABELS);

  const toggleCategory = (slug: string) => {
    setSelectedCategories((prev) =>
      prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const parsedFeePerItem = Number.parseInt(feePerItem, 10);
      if (!Number.isInteger(parsedFeePerItem) || parsedFeePerItem <= 0) {
        toast.error("Service fee per item harus berupa angka positif");
        return;
      }

      const parsedMaxItems = maxItems ? Number.parseInt(maxItems, 10) : undefined;
      if (maxItems && (!Number.isInteger(parsedMaxItems) || (parsedMaxItems ?? 0) <= 0)) {
        toast.error("Maksimal item harus berupa angka positif");
        return;
      }

      const countryName =
        tripType === "international"
          ? INTERNATIONAL_COUNTRIES.find((c) => c.code === selectedCountry)
              ?.name || selectedCountry
          : "Indonesia";
      const cityName =
        tripType === "international"
          ? selectedCity
          : selectedCity ||
            DOMESTIC_CITIES.find((c) => c.code === selectedCity)?.name || "";

      await tripsApi.create({
        trip_type: tripType,
        origin_city:
          tripType === "domestic"
            ? DOMESTIC_CITIES.find((c) => c.code === originCity)?.name ||
              originCity
            : undefined,
        destination_country: countryName,
        destination_city: cityName,
        departure_date: departureDate,
        return_date: returnDate,
        categories: selectedCategories,
        fee_per_item: parsedFeePerItem,
        max_items: parsedMaxItems,
        description: description || undefined,
      });
      toast.success("Trip berhasil dipublikasikan!");
      router.push("/dashboard/trips");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Gagal membuat trip. Coba lagi."));
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <Link
          href="/dashboard/trips"
          className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground mb-4 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali
        </Link>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">
          Buat Trip Baru
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Isi detail trip kamu, traveler lain akan bisa menemukan dan mengirim
          request
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Trip Type */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            🌍 Tipe Trip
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

        {/* Destination */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            📍 Destinasi
          </h2>

          {tripType === "international" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="country" className="text-sm">
                  Negara tujuan
                </Label>
                <Select
                  required
                  onValueChange={(v) => setSelectedCountry(v)}
                >
                  <SelectTrigger id="country" className="h-11">
                    <SelectValue placeholder="Pilih negara" />
                  </SelectTrigger>
                  <SelectContent>
                    {INTERNATIONAL_COUNTRIES.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        {c.flag} {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="city" className="text-sm">
                  Kota tujuan
                </Label>
                {selectedCountry &&
                INTERNATIONAL_COUNTRIES.find(
                  (c) => c.code === selectedCountry
                )?.cities.length ? (
                  <Select required onValueChange={(v) => setSelectedCity(v)}>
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
                      <SelectItem value="other">Lainnya</SelectItem>
                    </SelectContent>
                  </Select>
                ) : (
                  <Input
                    id="city"
                    placeholder="Pilih negara dulu"
                    required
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
                <Label htmlFor="originCity" className="text-sm">
                  Kota asal
                </Label>
                <Select required onValueChange={(v) => setOriginCity(v)}>
                  <SelectTrigger id="originCity" className="h-11">
                    <SelectValue placeholder="Pilih kota asal" />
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
                <Label htmlFor="destCity" className="text-sm">
                  Kota tujuan
                </Label>
                <Select required onValueChange={(v) => setSelectedCity(v)}>
                  <SelectTrigger id="destCity" className="h-11">
                    <SelectValue placeholder="Pilih kota tujuan" />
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
        </div>

        {/* Schedule */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            📅 Jadwal
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="departure" className="text-sm">
                Tanggal berangkat
              </Label>
              <Input
                id="departure"
                type="date"
                required
                className="h-11"
                value={departureDate}
                onChange={(e) => setDepartureDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="return" className="text-sm">
                Tanggal kembali
              </Label>
              <Input
                id="return"
                type="date"
                required
                className="h-11"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Categories */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            🏷️ Kategori
          </h2>
          <p className="text-xs text-muted-foreground">
            Pilih kategori barang yang bisa kamu bawakan
          </p>
          <div className="flex flex-wrap gap-2">
            {categoryEntries.map(([slug, label]) => (
              <button
                key={slug}
                type="button"
                onClick={() => toggleCategory(slug)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                  selectedCategories.includes(slug)
                    ? "border-brand bg-brand/10 text-brand"
                    : "border-border bg-card text-muted-foreground hover:border-brand/30"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Pricing & Capacity */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            💰 Harga & Kapasitas
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="fee" className="text-sm">
                Service fee per item (Rp)
              </Label>
              <Input
                id="fee"
                type="number"
                placeholder="50000"
                required
                className="h-11"
                min={0}
                value={feePerItem}
                onChange={(e) => setFeePerItem(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Biaya jasa yang kamu tentukan per item
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="maxItems" className="text-sm">
                Maks. item
              </Label>
              <Input
                id="maxItems"
                type="number"
                placeholder="20"
                className="h-11"
                min={1}
                max={100}
                value={maxItems}
                onChange={(e) => setMaxItems(e.target.value)}
              />
              <p className="text-xs text-muted-foreground">
                Jumlah slot item yang tersedia
              </p>
            </div>
          </div>
        </div>

        {/* Notes */}
        <div className="rounded-xl border border-border bg-card p-5 space-y-4">
          <h2 className="font-semibold text-foreground text-sm">
            📝 Catatan Tambahan
          </h2>
          <Textarea
            placeholder="Contoh: Saya bisa belanja di Akihabara, Shibuya, dan Shinjuku. Barang harus muat di koper cabin."
            className="min-h-[100px] resize-none"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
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
                Publikasikan Trip
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
