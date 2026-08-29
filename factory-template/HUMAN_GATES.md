# HUMAN GATES

## Nécessite toujours une validation humaine explicite

- Nom du produit, identité de marque, logo final
- Direction esthétique (choix entre plusieurs directions proposées, ex. A/B/C)
- Features : quoi construire / ne pas construire (MUST vs DON'T BUILD)
- Pricing (grille finale, montants)
- Stack technique (framework, DB, hosting)
- Architecture importante (monolithe vs modulaire, multi-tenancy, etc.)
- Lancement en production

## Peut être auto-approuvé (Fast Mode)

```
IF low-risk AND reversible AND consistent with existing decision → AUTO APPROVE
```

Exemples : favicon/variantes d'assets, metadata, Open Graph, structure de dossiers,
configuration standard, choix d'un composant shadcn existant, nommage de variables,
correctifs de bugs qui ne changent pas le comportement attendu.

## Dans le doute

Si un choix est réversible ET cohérent avec une décision déjà prise → auto-approve et
noter dans `decisions/` avec le tag RECOMMENDATION appliquée.
Si un choix est stratégique, irréversible ou à fort impact → toujours demander.
