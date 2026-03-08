"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { authApi } from "@/lib/api/auth";
import { getErrorMessage } from "@/lib/utils/error-message";
import { Plane, CheckCircle2, XCircle } from "lucide-react";

type VerifyState = "idle" | "loading" | "success" | "error";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "";
  const [state, setState] = useState<VerifyState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleVerify = async () => {
    if (!token) {
      setState("error");
      setErrorMessage("Token verifikasi tidak valid.");
      return;
    }

    setState("loading");
    setErrorMessage("");
    try {
      await authApi.verifyEmailConfirm(token);
      setState("success");
    } catch (error: unknown) {
      setState("error");
      setErrorMessage(getErrorMessage(error, "Verifikasi email gagal"));
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-card border border-border rounded-2xl p-8 shadow-sm text-center">
        <div className="inline-flex items-center justify-center w-12 h-12 bg-brand/10 rounded-xl mb-4">
          <Plane className="w-6 h-6 text-brand" />
        </div>
        <h1 className="text-2xl font-bold text-foreground tracking-tight">Verifikasi Email</h1>

        {state === "success" && (
          <div className="mt-6 space-y-3">
            <CheckCircle2 className="w-10 h-10 text-success mx-auto" />
            <p className="text-sm text-foreground">Email berhasil diverifikasi.</p>
            <Link href="/login">
              <Button className="w-full bg-brand hover:bg-brand-dark text-white">Lanjut ke Login</Button>
            </Link>
          </div>
        )}

        {state === "error" && (
          <div className="mt-6 space-y-3">
            <XCircle className="w-10 h-10 text-destructive mx-auto" />
            <p className="text-sm text-destructive">{errorMessage}</p>
            <Button onClick={() => void handleVerify()} className="w-full" variant="outline">
              Coba Lagi
            </Button>
          </div>
        )}

        {(state === "idle" || state === "loading") && (
          <div className="mt-6 space-y-4">
            <p className="text-sm text-muted-foreground">Klik tombol di bawah untuk memverifikasi email kamu.</p>
            <Button onClick={() => void handleVerify()} disabled={state === "loading"} className="w-full bg-brand hover:bg-brand-dark text-white">
              {state === "loading" ? "Memverifikasi..." : "Verifikasi Email"}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="text-sm text-muted-foreground">Memuat halaman...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
