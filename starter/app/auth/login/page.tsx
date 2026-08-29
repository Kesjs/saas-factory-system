"use client";

import * as React from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { getPostAuthRedirect } from "@/lib/supabase/postAuthRedirect";
import OtpVerification from "@/components/auth/OtpVerification";

export default function LoginPage() {
  const [email, setEmail] = React.useState("");
  const [codeSent, setCodeSent] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSendCode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      if (!isSupabaseConfigured()) {
        throw new Error("Configuration Supabase manquante. Contactez le support.");
      }

      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback`,
          shouldCreateUser: true,
        },
      });

      if (error) throw error;
      setCodeSent(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur lors de l'envoi du code. Vérifiez votre adresse email.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold">Connexion</h1>
          <p className="text-[13px] text-[var(--text-secondary,#52525B)]">
            Accédez à votre espace en toute simplicité.
          </p>
        </div>

        {errorMessage && (
          <div className="text-[12px] text-red-600 border border-red-200 bg-red-50 rounded-[6px] px-3 py-2">
            {errorMessage}
          </div>
        )}

        {!codeSent ? (
          <form onSubmit={handleSendCode} className="space-y-4">
            <div>
              <label className="block text-[12px] font-semibold mb-1.5">Votre adresse email</label>
              <input
                type="email"
                required
                placeholder="nom@exemple.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[var(--border-default,#E4E0D8)] rounded-[6px] text-[14px] focus:outline-none focus:border-[var(--brand-primary,#18181B)]"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading || !email}
              className="w-full py-2.5 px-4 bg-[var(--brand-primary,#18181B)] text-white text-[13px] font-semibold rounded-[6px] disabled:opacity-60 cursor-pointer"
            >
              {isLoading ? "Envoi..." : "Continuer"}
            </button>
          </form>
        ) : (
          <OtpVerification
            email={email}
            length={6}
            onSuccess={async () => {
              const redirectTo = await getPostAuthRedirect(email);
              window.location.href = redirectTo;
            }}
            onChangeEmail={() => setCodeSent(false)}
          />
        )}

        <p className="text-center text-[12px] text-[var(--text-secondary,#52525B)]">
          Pas encore de compte ?{" "}
          <a href="/auth/register" className="font-semibold text-[var(--brand-primary,#18181B)]">
            Créer un compte
          </a>
        </p>
      </div>
    </div>
  );
}
