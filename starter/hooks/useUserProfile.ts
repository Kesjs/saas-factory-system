"use client";

import { useEffect, useState } from "react";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/client";

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  role: string;
}

const DEFAULT_PROFILE: UserProfile = {
  name: "Utilisateur",
  email: "",
  avatar: "",
  role: "Membre",
};

/**
 * Adapter cette table par produit — c'est la seule chose spécifique au métier
 * dans ce fichier. Le reste (lecture Supabase, gestion du fallback) reste
 * identique quel que soit le SaaS.
 */
const ROLE_LABELS: Record<string, string> = {
  member: "Membre",
  admin: "Administrateur",
};

/**
 * Va chercher le vrai profil connecté dans Supabase. Ne jamais remplacer ceci
 * par une lecture localStorage non écrite ailleurs dans l'app — piège vécu
 * une fois, voir docs/LESSONS.md du SaaS Factory System.
 */
export function useUserProfile(): UserProfile {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);

  useEffect(() => {
    let isMounted = true;

    async function load() {
      if (!isSupabaseConfigured()) return;

      const supabase = createClient();
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) return;

      const { data } = await supabase
        .from("profiles")
        .select("full_name, email, avatar_url, role")
        .eq("id", user.id)
        .single();

      if (data && isMounted) {
        setProfile({
          name: data.full_name || "Utilisateur",
          email: data.email || user.email || "",
          avatar: data.avatar_url || "",
          role: ROLE_LABELS[data.role as string] || "Membre",
        });
      }
    }

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return profile;
}
