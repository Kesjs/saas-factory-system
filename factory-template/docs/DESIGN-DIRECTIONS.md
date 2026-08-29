# DESIGN-DIRECTIONS.md

4 directions visuelles prêtes à proposer à l'humain en Phase 11 (Human Gate
obligatoire — voir `HUMAN_GATES.md`). Ce ne sont pas des règles figées : ce sont des
points de départ concrets, à ajuster selon `docs/BRAND.md` et `docs/PRODUCT.md`.
Objectif : ne jamais faire choisir l'humain "dans le vide" — toujours sur des
options tangibles.

## Comment les présenter à l'utilisateur

1. Demander d'abord (si pas déjà répondu dans `PRODUCT.md`/`BRAND.md`) :
   - "Le produit doit inspirer confiance/sérieux, ou plutôt énergie/accessibilité ?"
   - "Tu as une référence visuelle (un site/produit que tu aimes) ?"
   - "Le public est plutôt technique/pro, ou grand public ?"
2. Recommander 1-2 directions parmi les 4 ci-dessous en fonction des réponses
   (RECOMMENDATION argumentée, jamais un choix imposé).
3. Construire un écran de référence (ex. la landing ou le dashboard) dans chacune
   des 2-3 directions proposées, pas juste une description textuelle.
4. L'humain choisit → `docs/DESIGN.md` → `DESIGN_DIRECTION = LOCKED`.

---

## A — Minimal

- **Sensation** : clarté, sérieux, sobre. Convient aux outils pro/B2B, SaaS
  techniques, produits où l'utilisateur veut aller vite sans friction visuelle.
- Typography : une seule famille sans-serif (ex. Inter, Geist), 2 poids max
  (400/600).
- Couleurs : palette quasi monochrome (zinc/slate) + une seule couleur d'accent.
- Radius : petit (4-6px).
- Ombres : quasi absentes, bordures fines à la place.
- Motion : minimal, transitions courtes (~150ms), pas d'animation décorative.
- Densité : compacte, beaucoup d'espace blanc structurant plutôt que décoratif.

## B — Editorial

- **Sensation** : rédactionnel, soigné, confiance par le contenu plutôt que par
  l'effet. Convient aux produits de contenu, médias, sites vitrine avec forte
  identité de marque.
- Typography : une serif ou display pour les titres + une sans-serif pour le corps
  (2 familles assumées).
- Couleurs : palette contrastée mais restreinte (fond clair/sombre net, une couleur
  d'accent forte utilisée avec parcimonie).
- Radius : faible à nul (angles droits assumés).
- Ombres : aucune ou très subtile — la hiérarchie vient de la typographie et de
  l'espacement, pas des effets.
- Motion : discret, sur le contenu (fade-in au scroll), jamais sur l'UI
  fonctionnelle.
- Densité : aérée, marges généreuses, lecture confortable.

## C — Premium

- **Sensation** : haut de gamme, exclusif. Convient aux produits financiers, immo
  haut de gamme, services premium, B2B à forte valeur perçue.
- Typography : sans-serif soignée avec variante de poids fine pour les grands
  titres (ex. 300 pour un hero, 600 pour l'UI).
- Couleurs : fond sombre ou neutre profond, accent unique et précieux (or, émeraude,
  bleu nuit), beaucoup de noir/blanc/gris pour laisser respirer l'accent.
- Radius : moyen (8-12px), cohérent partout.
- Ombres : subtiles mais présentes, pour donner de la profondeur sans lourdeur.
- Motion : soigné et lent (~250-300ms, easing doux), jamais de rebond ludique.
- Densité : généreuse, chaque élément a de l'espace pour respirer.

## D — Startup / Produit grand public

- **Sensation** : accessible, énergique, moderne. Convient aux produits grand
  public, outils de productivité, apps consumer.
- Typography : sans-serif ronde/moderne (ex. Geist, Plus Jakarta Sans), poids
  variés assumés (400/500/700).
- Couleurs : palette claire et vive, un accent saturé, fonds clairs avec touches de
  couleur (pas de noir dominant).
- Radius : grand (10-16px), aspect "doux".
- Ombres : douces et colorées (glow léger autour de l'accent), utilisées pour guider
  l'œil sur les CTA.
- Motion : ludique mais court, micro-interactions sur hover/click (scale léger,
  bounce discret).
- Densité : équilibrée, priorité à la lisibilité mobile.

---

## Anti-pattern à éviter dans toutes les directions

Mélanger des éléments de plusieurs directions (ex. radius premium + motion startup +
palette editorial) sans décision explicite = incohérence visuelle. Une direction
choisie s'applique à TOUT le produit, pas écran par écran.
