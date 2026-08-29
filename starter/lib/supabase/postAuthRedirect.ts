import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

/**
 * Décide où envoyer l'utilisateur après vérification OTP — basé sur son état
 * réel (onboarding fini ou non), jamais sur la page de départ (login vs
 * register). Voir docs/LESSONS.md.
 */
export async function getPostAuthRedirect(fallbackEmail?: string): Promise<string> {
  if (!isSupabaseConfigured()) return "/dashboard";

  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return "/dashboard";

  const { data: profile } = await supabase
    .from("profiles")
    .select("onboarding_completed")
    .eq("id", user.id)
    .single();

  if (profile?.onboarding_completed) {
    return "/dashboard";
  }

  const email = fallbackEmail || user.email || "";
  return `/onboarding?email=${encodeURIComponent(email)}`;
}
