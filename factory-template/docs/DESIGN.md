# DESIGN.md

## Direction (Phase 11 — Human Gate)
4 directions prêtes à proposer dans `docs/DESIGN-DIRECTIONS.md` (Minimal, Editorial,
Premium, Startup) — construire un écran de référence dans 2-3 d'entre elles plutôt
que de décrire dans le vide. L'humain choisit.
Une fois validée : `DESIGN_DIRECTION = LOCKED` — ne plus en changer arbitrairement.

- Direction choisie :
- Raison :

## Design System (Phase 12)
- Typography (font principale, secondaire si nécessaire, poids, tailles,
  line-height, letter-spacing — éviter les familles multiples sans justification) :
- Color System (Primary, Secondary, Accent, Background, Surface, Foreground, Muted,
  Border, Success, Warning, Error, Info — contrastes vérifiés) :
- Spacing / Sizing / Radius / Shadows / Borders :
- Icons :
- Motion :
- Breakpoints :
- Design Tokens (ex. `--primary`, `--background`, `--radius`, `--spacing`...) :
- Components & States :

## Component Registry
Avant de créer un composant personnalisé, vérifier dans l'ordre :
```
Design System existant → shadcn → Registry approuvé (21st/Magic UI/...) → Custom
```
Ne pas installer une nouvelle librairie uniquement pour un composant.
