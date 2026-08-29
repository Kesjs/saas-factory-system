"use client";

import * as React from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

interface OtpVerificationProps {
  email: string;
  length?: number;
  onSuccess?: () => void;
  onChangeEmail?: () => void;
}

export default function OtpVerification({
  email,
  length = 6,
  onSuccess,
  onChangeEmail,
}: OtpVerificationProps) {
  const [digits, setDigits] = React.useState<string[]>(Array(length).fill(""));
  const [isLoading, setIsLoading] = React.useState(false);
  const [isSuccess, setIsSuccess] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [countdown, setCountdown] = React.useState(60);
  const [resending, setResending] = React.useState(false);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  React.useEffect(() => {
    if (countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  React.useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const next = [...digits];
    next[index] = value.slice(-1);
    setDigits(next);
    if (value && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
    if (next.every((d) => d !== "") && next.length === length) {
      handleVerify(next.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = async (code: string) => {
    setIsLoading(true);
    setError(null);

    try {
      if (!isSupabaseConfigured()) {
        throw new Error("Configuration Supabase manquante. Contactez le support.");
      }

      const supabase = createClient();
      const { data, error: verifyError } = await supabase.auth.verifyOtp({
        email,
        token: code,
        type: "email",
      });

      if (verifyError) throw verifyError;
      if (!data.session) {
        throw new Error("Code incorrect ou expiré. Veuillez vérifier et réessayer.");
      }

      setIsSuccess(true);
      setTimeout(() => {
        if (onSuccess) {
          onSuccess();
        } else {
          window.location.href = "/dashboard";
        }
      }, 800);
    } catch (err: any) {
      setError(err.message || "Code incorrect. Réessayez.");
      setDigits(Array(length).fill(""));
      inputRefs.current[0]?.focus();
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    if (countdown > 0 || resending) return;
    setResending(true);
    setError(null);
    try {
      if (!isSupabaseConfigured()) {
        throw new Error("Configuration Supabase manquante. Contactez le support.");
      }
      const supabase = createClient();
      const { error: resendError } = await supabase.auth.signInWithOtp({
        email,
        options: { shouldCreateUser: true },
      });
      if (resendError) throw resendError;
      setCountdown(60);
    } catch (err: any) {
      setError(err.message || "Erreur lors du renvoi du code.");
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="space-y-4">
      <p className="text-[13px] text-[var(--text-secondary,#52525B)]">
        Code envoyé à <span className="font-semibold">{email}</span>
      </p>

      <div className="flex gap-2 justify-center">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              inputRefs.current[i] = el;
            }}
            type="text"
            inputMode="numeric"
            maxLength={1}
            value={d}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            disabled={isLoading || isSuccess}
            className="w-11 h-12 text-center text-lg font-semibold border border-[var(--border-default,#E4E0D8)] rounded-[6px] focus:outline-none focus:border-[var(--brand-primary,#18181B)]"
          />
        ))}
      </div>

      {error && <p className="text-[12px] text-red-600 text-center">{error}</p>}
      {isSuccess && <p className="text-[12px] text-green-600 text-center">Vérifié ✓</p>}

      <div className="text-center space-y-2">
        <button
          type="button"
          onClick={handleResend}
          disabled={countdown > 0 || resending}
          className="text-[12px] font-medium text-[var(--text-secondary,#52525B)] disabled:opacity-50 cursor-pointer"
        >
          {countdown > 0 ? `Renvoyer le code (${countdown}s)` : resending ? "Envoi..." : "Renvoyer le code"}
        </button>
        {onChangeEmail && (
          <div>
            <button
              type="button"
              onClick={onChangeEmail}
              className="text-[12px] font-medium text-[var(--text-secondary,#52525B)] hover:underline cursor-pointer"
            >
              ← Changer d'adresse email
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
