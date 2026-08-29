# skill: security

## Quand l'utiliser
Phase 16 (Security), et en revue avant tout déploiement (`tasks/production-readiness.md`).

## Points vérifiés systématiquement sur ce starter

- **Auth** : passwordless OTP (`components/auth/OtpVerification.tsx`) — aucun mode
  de secours qui accepte un code invalide. Si Supabase n'est pas configuré
  (`isSupabaseConfigured()` retourne false), l'app doit échouer avec un message
  clair, jamais simuler un succès.
- **RLS** : chaque table doit avoir des policies explicites (voir
  `skills/database/`) — ne jamais désactiver RLS "temporairement".
- **Middleware** : `middleware.ts` protège `/dashboard` et `/onboarding` — toute
  nouvelle zone protégée doit être ajoutée au `matcher`, vérifiée manuellement
  (naviguer dessus déconnecté → doit rediriger).
- **Secrets** : `NEXT_PUBLIC_SUPABASE_URL`/`NEXT_PUBLIC_SUPABASE_ANON_KEY` en
  variables d'environnement uniquement, jamais commités. Toute clé serveur
  (service role, API tiers) ne doit jamais porter le préfixe `NEXT_PUBLIC_`.
- **Rate limiting / énumération** : à vérifier côté Supabase Auth (paramètres du
  projet) avant mise en prod — pas géré par le code du starter par défaut.

## Checklist Security QA
Authentication, authorization, sessions, permissions, RLS, validation,
sanitization, XSS, injection, CSRF (selon architecture), secrets, uploads,
webhooks, rate limiting, password recovery, logs, environnement.

## Ce que ce skill interdit
- Tout fallback qui contourne une vérification de sécurité en cas de config
  manquante.
- Exposer une clé serveur côté client (préfixe `NEXT_PUBLIC_` mal utilisé).
- Désactiver RLS pour débloquer un développement en cours.

## Documents à consulter
`docs/SECURITY.md`, `docs/AUTH.md`, `docs/LESSONS.md`.
