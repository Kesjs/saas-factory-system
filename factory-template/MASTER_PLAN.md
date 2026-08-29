# MASTER PLAN — SaaS Factory Complete

## Mission
Transformer une idée en produit complet, cohérent, accessible, sécurisé, testé et déployable. La Factory orchestre l'IA; elle ne remplace pas les décisions humaines importantes.

## Pipeline
0. Intake → 1. Product → 2. Market/Competition → 3. Business/Pricing → 4. PRD/Features → 5. Page Inventory/Content → 6. UX/Flows → 7. Design Research → 8. Variants/Preview → 9. Design System/Interactions → 10. Technical Architecture → 11. Capability Planning → 12. Installation/Setup → 13. Baseline → 14. Task Graph → 15. Implementation → 16. Automated Tests → 17. Browser QA → 18. Visual/A11y/Security QA → 19. Completeness → 20. Production → 21. Deploy → 22. Smoke Test → 23. Handoff.

## Hard gates
- Product Gate: problem, audience, value, scope documented.
- Design Gate: critical directions selected; tokens and component rules defined.
- Technical Gate: architecture, data, auth/security and dependencies decided.
- Capability Gate: required tools identified; optional tools selected by user.
- Setup Gate: only approved dependencies/tools installed and baseline green.
- Feature Gate: each feature meets Definition of Done.
- Release Gate: completeness, security, accessibility, browser, visual, build and smoke checks pass.

## Tool installation policy
Never install the entire ecosystem. First determine the actual product requirements. Then classify tools as REQUIRED / RECOMMENDED / OPTIONAL. Ask the user for OPTIONAL choices. Install/configure only REQUIRED + selected OPTIONAL. Record exact versions/configuration in `docs/DEPENDENCIES.md` and `registry/project-capabilities.json`.

## Design policy
Use a project-specific design system. shadcn/ui is the primitive/composition base when selected. 21st.dev and Magic UI are pattern sources; Impeccable is a critique layer; Figma is a collaboration/prototyping layer. Do not blindly copy. For high-uncertainty screens, generate at most 2–3 lightweight directions/previews; for routine screens, use established patterns directly.

## User overrides
Experienced users may override stack, UX, design, tooling, or process. Record the override, impacted docs/tasks, and re-plan only impacted work.

## Completion
A project is not complete because it builds. It is complete only after all applicable pages/routes, interactions, states, permissions, tests, responsive checks, visual QA, accessibility, security, production configuration and smoke tests are verified.
