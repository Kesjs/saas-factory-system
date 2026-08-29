# LESSONS.md

Pièges réels rencontrés (pas théoriques) — à vérifier explicitement avant de déclarer
une feature/page "terminée". Alimenter ce fichier à chaque nouveau bug trouvé, sur
n'importe quel projet utilisant ce repo.

## Checklist "avant de dire que c'est fini"

- [ ] Aucun bouton `alert()` ou console.log qui simule une action
- [ ] Aucune donnée d'identité utilisateur codée en dur (vérifier que le profil
      affiché vient bien de la session réelle)
- [ ] Aucun localStorage/state lu mais jamais écrit nulle part
- [ ] Sidebar/menu mobile réellement testé (pas juste "responsive parce que
      Tailwind")
- [ ] Tous les liens de navigation pointent vers une page qui existe
- [ ] Recherche/command palette branchée à de vraies données
- [ ] Aucun mode "prototype"/fallback qui contourne une vérification de sécurité
- [ ] Aucune donnée factice insérée en base à l'insu de l'utilisateur
- [ ] Design system réellement suivi (pas de couleurs/rayons/animations en dur qui
      divergent de DESIGN.md)
- [ ] Table de données responsive (pas juste `overflow-x-auto` — prévoir une vue
      carte sur petit écran)

## Format d'entrée pour un nouveau piège trouvé

### [Date] — [Projet] — [Titre court]
- Symptôme observé :
- Cause réelle :
- Fix appliqué :
- Comment l'éviter la prochaine fois :
