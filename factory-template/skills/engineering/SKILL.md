# skill: engineering

## Quand l'utiliser
Phase 17 (Implementation) et toute modification de code après.

## Conventions imposées par le starter (Next.js + Supabase)

- **Client Supabase** : toujours passer par `lib/supabase/client.ts` (côté client)
  ou `lib/supabase/server.ts` (côté serveur) — jamais instancier un client Supabase
  ailleurs dans le code.
- **Redirection post-auth** : toujours via `lib/supabase/postAuthRedirect.ts`, basée
  sur l'état réel (`profiles.onboarding_completed`), jamais sur la page de départ.
  Piège vécu (`docs/LESSONS.md`) : ne jamais recoder cette logique ailleurs.
- **Profil utilisateur** : toujours via `hooks/useUserProfile.ts`, qui lit
  Supabase — jamais de données statiques codées en dur, jamais de lecture
  localStorage qui n'est écrite nulle part.
- **Protection des routes** : gérée dans `middleware.ts`, avec le `matcher` en bas
  du fichier. Nouvelle route protégée → ajouter au `matcher`, ne pas dupliquer la
  logique de vérification ailleurs.
- **Sidebar** : `components/ui/sidebar.tsx` fournit le contexte
  (`SidebarProvider`/`useSidebar`) — l'étendre plutôt que recréer un système de
  layout parallèle.
- **Navigation dashboard** : `NAV_ITEMS` dans `components/dashboard/AppSidebar.tsx`
  — ajouter une entrée ici plutôt que de créer un composant de nav séparé par page.

## Ordre d'implémentation (rappel `MASTER_PLAN.md`)
```
Architecture → Project Foundation → Database → Authentication → App Shell
→ Core Features → Secondary Features → Landing → Settings → Integrations
```
Ne jamais générer tout le projet en une seule opération incontrôlée — une
feature/tâche à la fois, vérifiée avant de passer à la suivante.

## Avant d'ajouter une dépendance
1. Vérifier qu'elle n'existe pas déjà dans `package.json`.
2. Vérifier qu'un équivalent shadcn/primitive native ne suffit pas.
3. Justifier dans `decisions/` (voir `docs/TECH-STACK.md` → USE/DON'T USE).

## Ce que ce skill interdit
- Écrire un `alert()`/`console.log` qui simule une action réelle.
- Un bouton ou lien qui pointe vers une page qui n'existe pas encore.
- Un fallback silencieux qui masque une erreur de configuration (ex. Supabase mal
  configuré doit échouer avec un message clair, jamais un faux succès).
- Dupliquer une logique déjà centralisée (auth, redirect, profil) dans un nouveau
  fichier.

## Documents à consulter
`docs/ARCHITECTURE.md`, `docs/TECH-STACK.md`, `docs/LESSONS.md`, `starter/README.md`.
