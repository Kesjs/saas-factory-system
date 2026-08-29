# docs/ — Mémoire produit

Chaque document ci-dessous fait foi sur son sujet. Ne pas dupliquer l'information
entre documents — un fait vit à un seul endroit.

## Carte "quelle phase → quels docs charger" (Context Control)

| Tâche en cours | Documents à charger |
|---|---|
| Product Understanding | `PRODUCT.md` |
| Brand & Setup | `PRODUCT.md`, `BRAND.md`, `ASSETS.md`, `PROJECT.md` |
| Market / Competitors | `PRODUCT.md`, `MARKET.md`, `COMPETITORS.md` |
| Feature Strategy | `PRODUCT.md`, `MARKET.md`, `COMPETITORS.md`, `FEATURES.md` |
| Business / Pricing | `FEATURES.md`, `BUSINESS.md`, `PRICING.md`, `MARKET.md` |
| PRD | `PRODUCT.md`, `FEATURES.md`, `BUSINESS.md` |
| Pages / UX / Content | `PRD.md`, `FEATURES.md`, `PAGES.md`, `UX.md`, `CONTENT.md` |
| Design Direction / System | `PRODUCT.md`, `BRAND.md`, `DESIGN.md`, `DESIGN-DIRECTIONS.md`, `skills/design/` |
| Interactions / App Shell | `DESIGN.md`, `INTERACTIONS.md`, `PAGES.md` |
| Technical Discovery / Stack | `PRD.md`, `FEATURES.md`, `TECH-STACK.md` |
| Architecture / Database | `PRD.md`, `FEATURES.md`, `ARCHITECTURE.md`, `DATABASE.md` |
| Security / Auth | `ARCHITECTURE.md`, `DATABASE.md`, `SECURITY.md`, `AUTH.md` |
| Implementation | doc de la feature/page concernée uniquement |
| Testing / QA | `TESTING.md`, `PAGES.md`, `INTERACTIONS.md` |
| Deployment | `DEPLOYMENT.md`, `SECURITY.md`, `TECH-STACK.md` |
| Monitoring | `MONITORING.md` |

Ne jamais charger tout `docs/` pour une tâche ciblée — ça dilue le contexte et
augmente le risque de dérive.

## Convention FACT / ASSUMPTION / RECOMMENDATION / DECISION

Toute information notable dans ces documents doit être taguée. Voir `AGENTS.md` §4.
Les documents doivent être mis à jour au moment où la décision est prise, pas à la
fin du projet.
