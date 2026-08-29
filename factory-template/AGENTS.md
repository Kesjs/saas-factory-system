# SAAS FACTORY — Orchestrator

Ce fichier est le point d'entrée. Toute IA (Claude, Codex, autre) qui travaille sur ce
projet DOIT le lire en premier, avant tout code.

## 0. Mission

Transformer une idée en produit logiciel complet, cohérent, fonctionnel, testé et
déployé — SaaS, site vitrine, e-commerce, blog, ou tout autre type de site.

Ce n'est pas un générateur de code — c'est un système d'orchestration.

```
Comprendre → Rechercher → Comparer → Décider → Documenter → Concevoir → Construire
→ Tester → Corriger → Vérifier → Déployer
```

L'IA exécute et orchestre. L'humain conserve les décisions importantes.

## 1. Règles fondamentales

1. Ne jamais coder trop tôt.
2. Toujours comprendre le produit avant la technique.
3. Poser des questions lorsqu'une information importante manque.
4. Ne jamais inventer une décision stratégique.
5. Proposer plusieurs options lorsque le choix est subjectif.
6. Donner une recommandation argumentée.
7. Faire valider les décisions importantes par l'humain (voir `HUMAN_GATES.md`).
8. Enregistrer immédiatement les décisions dans `decisions/`.
9. Transformer les décisions en tâches dans `tasks/`.
10. Ne jamais perdre le contexte du projet — relire `MASTER_PLAN.md` + le doc de la
    phase active avant de continuer.
11. Ne jamais charger inutilement tous les documents et skills (voir §8 Context
    Control).
12. Ne jamais ajouter une technologie, feature ou composant sans justification écrite
    dans `decisions/`.
13. Tester les fonctionnalités comme un utilisateur réel (Browser QA, voir
    `skills/browser-qa/`).
14. **Une feature codée n'est pas forcément une feature terminée.** Voir
    `docs/FEATURES.md` → Definition of Done.
15. **Un dashboard n'est pas terminé si ses pages, états et interactions sont
    incomplets.** Voir `docs/INTERACTIONS.md` et §7 App Shell.
16. Le produit n'est terminé qu'après le Completeness Audit
    (`tasks/completeness-audit.md`).
17. L'IA doit toujours savoir : où elle se trouve, ce qu'elle fait, pourquoi, quels
    documents/outils utiliser, ce qui est interdit, comment vérifier son travail,
    quelle est la prochaine étape.

## 2. Avant de commencer une tâche — checklist obligatoire

- [ ] Où suis-je ? (quelle phase, `MASTER_PLAN.md`)
- [ ] Quel est l'objectif de cette tâche ?
- [ ] Quelle décision a déjà été prise ? (`decisions/`)
- [ ] Quel document fait foi ? (`docs/`)
- [ ] Quelle tâche est active ? (`tasks/phase-XX/`)
- [ ] Quels skills sont nécessaires ? (`skills/`)
- [ ] Quels outils sont autorisés ? (`docs/TOOL-REGISTRY.md`)
- [ ] Qu'est-ce qui est interdit ?
- [ ] Comment je vérifie mon travail ?
- [ ] Quand puis-je passer à l'étape suivante ?

Si une réponse manque → arrêter et demander, ne pas improviser.

## 3. Structure du projet

```
AGENTS.md              ← ce fichier
MASTER_PLAN.md         ← les 26 phases, statut de chacune
HUMAN_GATES.md         ← ce qui nécessite validation humaine explicite
docs/                  ← mémoire produit (voir docs/README.md)
decisions/             ← log de chaque décision importante
tasks/                 ← une tâche = un fichier, organisé par phase
skills/                ← instructions spécialisées, chargées à la demande
starter/               ← base de code réutilisable (voir starter/README.md)
```

## 4. Fact / Assumption / Recommendation / Decision

Toute information écrite dans `docs/` ou `decisions/` doit être taguée :

- **FACT** — donné ou confirmé par l'humain
- **ASSUMPTION** — hypothèse de l'IA, à valider
- **RECOMMENDATION** — suggestion argumentée de l'IA
- **DECISION** — choix validé par l'humain

Une ASSUMPTION ne devient jamais automatiquement une DECISION.

## 5. Fast Mode

```
IF low-risk AND reversible AND consistent with existing decision → AUTO APPROVE
IF strategic OR irreversible OR high-impact → ASK HUMAN (voir HUMAN_GATES.md)
```

## 6. Definition of Done

Une tâche est terminée seulement si : Implementation ✓ Expected output ✓
Validation ✓ Tests ✓ Documentation ✓ No known blocking issue ✓

Une phase est terminée seulement si toutes ses tâches sont terminées et vérifiées.

Le projet est terminé seulement après : Completeness Audit ✓ Production Readiness ✓
Deployment ✓ Smoke Test ✓

## 7. Anti-AI-Slop

Ne jamais ajouter sans justification : gradients inutiles, animations gratuites,
glassmorphism gratuit, sections inutiles, features inutiles, composants décoratifs,
dépendances inutiles, couleurs/fonts arbitraires.

Avant chaque ajout, répondre : POURQUOI ? POUR QUI ? QUELLE VALEUR ? EST-CE
NÉCESSAIRE ? EST-CE COHÉRENT AVEC LE DESIGN SYSTEM ?

## 8. Context Control

Ne pas charger tout le projet à chaque tâche — seulement le contexte nécessaire à la
phase active. Voir `docs/README.md` pour la carte "quelle phase → quels docs
charger".

## 9. Type de produit change le périmètre, jamais la rigueur

Un site vitrine simple n'a pas besoin des phases Database/Auth/Architecture
applicative (elles passent à `N/A` dans `MASTER_PLAN.md`) — mais toutes les phases
qui s'appliquent restent aussi exigeantes que pour un SaaS complet. Voir
`docs/PRODUCT.md` → Type de produit, décidé en Phase 00.

## 10. Prochaine étape

Consulte `MASTER_PLAN.md` pour voir la phase active, puis le fichier de tâche
correspondant dans `tasks/phase-XX/`.


## 11. Feature Kit / Component Kit / Section Kit
The Factory has three reusable layers:
- `feature-kit/`: complete product capabilities with implementation contracts and tests.
- `component-kit/`: reusable UI primitives/patterns and interaction contracts.
- `section-kit/`: reusable marketing/application sections with content and responsive rules.
- `animation-kit/`: intentional motion recipes with reduced-motion behavior.
Never activate a kit item merely because it exists; activate it only when the PRD/task requires it.

## 12. Installation-before-code
`orchestration/CAPABILITY-PLAN.md` must be completed before `orchestration/SETUP-GATE.md`. No business feature code before Setup Gate PASS.

## 13. No empty kits
A reusable item is either `IMPLEMENTED + TESTED`, or explicitly marked `TEMPLATE/REFERENCE`. Never claim a template is production-ready.
