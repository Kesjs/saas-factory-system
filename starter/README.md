# SaaS Starter

Base technique réutilisable — auth OTP fonctionnelle, dashboard shell avec sidebar
mobile qui marche vraiment, profil utilisateur réel (pas de fausses données). Rien
d'esthétique n'est figé ici — le design se refait à chaque projet via le SaaS Factory
System (`DESIGN.md`, Phase 11-12).

## Ce qui est déjà câblé

- **Auth passwordless (email + OTP)** — `app/auth/login`, `app/auth/register`,
  `app/auth/callback`, `components/auth/OtpVerification.tsx`. Aucun mode de secours
  qui accepte un code invalide — si Supabase n'est pas configuré, ça échoue avec un
  message clair, jamais un faux succès.
- **Redirection post-connexion intelligente** — `lib/supabase/postAuthRedirect.ts`,
  basée sur `profiles.onboarding_completed`, jamais sur la page de départ.
- **`middleware.ts`** — protège `/dashboard` et gère la redirection onboarding
  automatiquement.
- **Profil utilisateur réel** — `hooks/useUserProfile.ts`, va chercher les vraies
  données Supabase, pas de localStorage jamais écrit.
- **Sidebar mobile qui fonctionne** — `components/ui/sidebar.tsx` : vrai tiroir
  off-canvas sur mobile, jamais un `position: fixed` qui bouffe l'écran.
- **Schéma DB de base** — `docs/supabase_schema.sql` : table `profiles` avec RLS et
  trigger de création automatique.

## Ce qui N'EST PAS inclus (volontairement)

- Paiement (Mobile Money ou autre) — trop spécifique par projet/pays, à ajouter selon
  `docs/PRICING.md` et `docs/BUSINESS.md` du projet
- Toute feature métier — ce starter n'a que le socle, pas de "biens", "clients",
  "produits"...
- Design final — les tokens dans `app/globals.css` sont neutres exprès, à remplacer

## Comment l'utiliser pour un nouveau projet

1. Copie ce dossier comme base du nouveau repo
2. Applique le SaaS Factory System (`../saas-factory-template/`) pour les décisions
   produit/design
3. Si le produit n'a pas besoin de comptes (voir `PRODUCT.md` → Authentification
   nécessaire ?) → supprime `app/auth/`, `middleware.ts`, `hooks/useUserProfile.ts`
4. Remplace les tokens de `app/globals.css` par la vraie direction visuelle validée
5. Étends `docs/supabase_schema.sql` avec les tables spécifiques au produit
6. Adapte `NAV_ITEMS` dans `components/dashboard/AppSidebar.tsx`

## Variables d'environnement requises

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

## Chaque bug trouvé en l'utilisant

S'ajoute à `docs/LESSONS.md` du SaaS Factory System — et si le bug est dans CE
starter (pas juste le projet du moment), corriger ici aussi, pour que le prochain
projet en bénéficie directement.
