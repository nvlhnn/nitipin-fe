"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authApi } from "@/lib/api/auth";
import { getErrorMessage } from "@/lib/utils/error-message";
import { Plane, ArrowLeft, Mail } from "lucide-react";
import toast from "react-hot-toast";

export default function ForgotPasswordPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await authApi.forgotPassword(email);
      setIsLoading(false);
      setSubmitted(true);
    } catch (error: unknown) {
      setIsLoading(false);
      toast.error(getErrorMessage(error, "Gagal mengirim email reset password"));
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

      {submitted ? (
        /* Success state */
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-success/10 flex items-center justify-center mb-6">
            <Mail className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-2xl font-bold text-foreground tracking-tight">
            Cek email kamu
          </h2>
          <p className="mt-3 text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
            Kami sudah mengirim link reset password ke email kamu. Cek inbox atau
            folder spam.
          </p>
          <Button
            variant="outline"
            className="mt-8"
            onClick={() => setSubmitted(false)}
          >
            Kirim ulang
          </Button>
          <p className="mt-6 text-sm text-muted-foreground">
            <Link
              href="/login"
              className="text-brand hover:text-brand-dark font-semibold transition-colors inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              Kembali ke login
            </Link>
          </p>
        </div>
      ) : (
        /* Form state */
        <>
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-foreground tracking-tight">
              Lupa password?
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Masukkan email kamu dan kami akan mengirim link untuk reset
              password.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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

            <Button
              type="submit"
              className="w-full h-11 bg-brand hover:bg-brand-dark text-white font-semibold"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                "Kirim Link Reset"
              )}
            </Button>
          </form>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            <Link
              href="/login"
              className="text-brand hover:text-brand-dark font-semibold transition-colors inline-flex items-center gap-1"
            >
              <ArrowLeft className="w-3 h-3" />
              Kembali ke login
            </Link>
          </p>
        </>
      )}
    </>
  );
}
