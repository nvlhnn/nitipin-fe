"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getGoogleIdToken } from "@/lib/auth/google";
import { Plane, Eye, EyeOff, ArrowRight, Check } from "lucide-react";
import { useAuthStore } from "@/lib/stores/auth-store";
import { getErrorMessage } from "@/lib/utils/error-message";
import toast from "react-hot-toast";

const passwordRequirements = [
  { label: "Minimal 8 karakter", test: (p: string) => p.length >= 8 },
  { label: "Huruf besar & kecil", test: (p: string) => /[a-z]/.test(p) && /[A-Z]/.test(p) },
  { label: "Minimal 1 angka", test: (p: string) => /\d/.test(p) },
];

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { register, googleLogin, isLoading } = useAuthStore();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await register(name, email, password);
      toast.success("Akun berhasil dibuat!");
      router.push("/dashboard");
    } catch (err: unknown) {
      toast.error(getErrorMessage(err, "Registrasi gagal. Coba lagi."));
    }
  };

  const handleGoogleRegister = async () => {
    try {
      const idToken = await getGoogleIdToken();
      await googleLogin(idToken);
      toast.success("Akun Google berhasil digunakan!");
      router.push("/dashboard");
    } catch (error: unknown) {
      toast.error(getErrorMessage(error, "Registrasi Google gagal"));
    }
  };

  return (
    <>
      {/* Mobile logo */}
      <div className="flex items-center gap-2 mb-8 lg:hidden">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-brand flex items-center justify-center">
            <Plane className="w-5 h-5 text-white -rotate-45" />
          </div>
          <span className="text-xl font-bold text-foreground tracking-tight">
            Nitipin
          </span>
        </Link>
      </div>

      {/* Header */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground tracking-tight">
          Buat akun baru
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          Mulai jadi bagian dari Nitipin
        </p>
      </div>

      {/* Google OAuth */}
      <Button
        variant="outline"
        className="w-full h-11 text-sm font-medium"
        type="button"
        disabled={isLoading}
        onClick={() => {
          void handleGoogleRegister();
        }}
      >
        <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
          <title>Google logo</title>
          <path
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
            fill="#4285F4"
          />
          <path
            d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            fill="#34A853"
          />
          <path
            d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
            fill="#FBBC05"
          />
          <path
            d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
            fill="#EA4335"
          />
        </svg>
        Daftar dengan Google
      </Button>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-border" />
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="bg-background px-3 text-muted-foreground">
            atau daftar dengan email
          </span>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-sm font-medium">
            Nama lengkap
          </Label>
          <Input
            id="name"
            type="text"
            placeholder="Masukkan nama lengkap"
            required
            autoComplete="name"
            className="h-11"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" className="text-sm font-medium">
            Email
          </Label>
          <Input
            id="email"
            type="email"
            placeholder="nama@email.com"
            required
            autoComplete="email"
            className="h-11"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="password" className="text-sm font-medium">
            Password
          </Label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Buat password"
              required
              autoComplete="new-password"
              className="h-11 pr-10"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button
              type="button"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Password requirements */}
          {password.length > 0 && (
            <div className="mt-2 space-y-1.5">
              {passwordRequirements.map((req) => {
                const met = req.test(password);
                return (
                  <div
                    key={req.label}
                    className={`flex items-center gap-2 text-xs transition-colors ${
                      met ? "text-success" : "text-muted-foreground"
                    }`}
                  >
                    <Check
                      className={`w-3 h-3 ${
                        met ? "opacity-100" : "opacity-30"
                      }`}
                    />
                    {req.label}
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <Button
          type="submit"
          className="w-full h-11 bg-brand hover:bg-brand-dark text-white font-semibold mt-2"
          disabled={isLoading}
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <>
              Buat Akun
              <ArrowRight className="w-4 h-4 ml-1" />
            </>
          )}
        </Button>

        {/* Terms */}
        <p className="text-xs text-muted-foreground text-center leading-relaxed">
          Dengan mendaftar, kamu menyetujui{" "}
          <Link href="/explore" className="text-brand hover:underline">
            Syarat &amp; Ketentuan
          </Link>{" "}
          dan{" "}
          <Link href="/explore" className="text-brand hover:underline">
            Kebijakan Privasi
          </Link>{" "}
          Nitipin.
        </p>
      </form>

      {/* Footer */}
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Sudah punya akun?{" "}
        <Link
          href="/login"
          className="text-brand hover:text-brand-dark font-semibold transition-colors"
        >
          Masuk
        </Link>
      </p>
    </>
  );
}
