"use client";

import * as React from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";
import { getPostAuthRedirect } from "@/lib/supabase/postAuthRedirect";
import OtpVerification from "@/components/auth/OtpVerification";

export default function RegisterPage() {
  const [email, setEmail] = React.useState("");
  const [otpSent, setOtpSent] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(false);
  const [errorMessage, setErrorMessage] = React.useState<string | null>(null);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      if (!isSupabaseConfigured()) {
        throw new Error("Configuration Supabase manquante. Contactez le support.");
      }

      const supabase = createClient();

      // Trace d'intérêt — adapter/retirer selon le produit. Ne jamais y écrire
      // de valeurs par défaut inventées (profil, ville...) avant de les
      // connaître réellement — voir docs/LESSONS.md.
      // await supabase.from("leads_waitlist").insert([{ email, source: "register_page" }]);

      const { error } = await supabase.auth.signInWithOtp({
        email,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/onboarding`,
          shouldCreateUser: true,
        },
      });

      if (error) throw error;
      setOtpSent(true);
    } catch (err: any) {
      setErrorMessage(err.message || "Erreur lors de l'inscription.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-1">
          <h1 className="text-2xl font-bold">Créer un compte</h1>
        </div>

        {errorMessage && (
          <div className="text-[12px] text-red-600 border border-red-200 bg-red-50 rounded-[6px] px-3 py-2">
            {errorMessage}
          </div>
        )}

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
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
              {isLoading ? "Envoi..." : "Créer mon compte"}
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
            onChangeEmail={() => setOtpSent(false)}
          />
        )}

        <p className="text-center text-[12px] text-[var(--text-secondary,#52525B)]">
          Déjà un compte ?{" "}
          <a href="/auth/login" className="font-semibold text-[var(--brand-primary,#18181B)]">
            Se connecter
          </a>
        </p>
      </div>
    </div>
  );
}
