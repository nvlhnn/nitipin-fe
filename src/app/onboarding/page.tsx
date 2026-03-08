"use client";

import { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plane, Camera, ArrowRight, User } from "lucide-react";

export default function OnboardingPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatarPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // TODO: Implement profile completion
    setTimeout(() => {
      setIsLoading(false);
      router.push("/welcome");
    }, 1500);
  };

  const handleSkip = () => {
    router.push("/welcome");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-10 justify-center">
          <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center">
            <Plane className="w-5 h-5 text-white -rotate-45" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            Nitipin
          </span>
        </div>

        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-foreground tracking-tight">
            Lengkapi Profilmu
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Profil lengkap meningkatkan kepercayaan pengguna lain
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar */}
          <div className="flex justify-center">
            <button
              type="button"
              className="relative group"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="w-24 h-24 rounded-full bg-muted flex items-center justify-center overflow-hidden border-2 border-border group-hover:border-brand transition-colors">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-10 h-10 text-muted-foreground" />
                )}
              </div>
              <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-brand text-white flex items-center justify-center shadow-md group-hover:bg-brand-dark transition-colors">
                <Camera className="w-4 h-4" />
              </div>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleAvatarChange}
            />
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone" className="text-sm font-medium">
              Nomor Telepon
            </Label>
            <div className="flex gap-2">
              <div className="flex items-center px-3 rounded-md border border-input bg-muted text-sm text-muted-foreground h-11 shrink-0">
                +62
              </div>
              <Input
                id="phone"
                type="tel"
                placeholder="812 3456 7890"
                autoComplete="tel"
                className="h-11"
              />
            </div>
          </div>

          {/* City */}
          <div className="space-y-2">
            <Label htmlFor="city" className="text-sm font-medium">
              Kota
            </Label>
            <Input
              id="city"
              type="text"
              placeholder="Contoh: Jakarta, Surabaya, Bandung"
              autoComplete="address-level2"
              className="h-11"
            />
          </div>

          {/* Submit */}
          <Button
            type="submit"
            className="w-full h-11 bg-brand hover:bg-brand-dark text-white font-semibold"
            disabled={isLoading}
          >
            {isLoading ? (
              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                Simpan & Lanjutkan
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </Button>

          {/* Skip */}
          <button
            type="button"
            onClick={handleSkip}
            className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Lewati untuk sekarang →
          </button>
        </form>
      </div>
    </div>
  );
}
