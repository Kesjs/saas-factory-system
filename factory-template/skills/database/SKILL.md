# skill: database

## Quand l'utiliser
Phase 15 (Database), et chaque fois qu'une table/colonne est ajoutée en
implémentation.

## Convention du starter (Supabase/Postgres)

- Schéma de base dans `starter/docs/supabase_schema.sql` : table `profiles` liée à
  `auth.users`, RLS activée, trigger `handle_new_user()` qui crée le profil
  automatiquement à l'inscription.
- **Étendre ce fichier**, ne pas le remplacer — ajouter les tables métier du
  produit à la suite, avec le même style (RLS + policies explicites dès la
  création de la table, jamais ajoutées "plus tard").
- Toute nouvelle table doit avoir : `id`, RLS activée, policies explicites
  (select/insert/update/delete selon besoin), `created_at`/`updated_at`.

## Checklist avant de considérer une table "prête"
- [ ] RLS activée (`alter table ... enable row level security`)
- [ ] Policies couvrant tous les accès prévus (pas de table ouverte par défaut)
- [ ] Relations avec `on delete cascade`/`set null` réfléchies, pas par défaut
- [ ] Indexes sur les colonnes utilisées en filtre/jointure fréquents
- [ ] Migration versionnée, pas de modification manuelle en prod

## Ce que ce skill interdit
- Créer une table sans RLS "pour aller vite, on sécurisera après".
- Dupliquer `profiles` ou la logique d'auto-création de profil.
- Stocker des données métier dans `auth.users.raw_user_meta_data` au lieu d'une
  vraie table.

## Documents à consulter
`docs/DATABASE.md`, `docs/SECURITY.md`, `starter/docs/supabase_schema.sql`.
