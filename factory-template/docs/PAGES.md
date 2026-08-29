# PAGES.md

Inventaire de toutes les pages. Chaque page doit être traçable et testable, et suivre
un "Page Contract" (voir modèle ci-dessous).

## Structure type

```
PUBLIC
├── /
├── /pricing
├── /contact
└── ...
AUTH
├── /login
├── /register
└── ...
APP
├── /dashboard
└── ...
SYSTEM
├── /404
├── /403
├── /500
└── /maintenance
```

## Page Contract (modèle — dupliquer par page)

```
PAGE: /exemple
Purpose:
Required:
States: Loading | Empty | Error | Populated
Interactions:
Responsive: Desktop | Tablet | Mobile
Accessibility: Keyboard | Focus | Labels | Semantics
```


## Completeness rule
The page inventory is authoritative. Every navigation destination must map to a page/task. For each page define purpose, audience, route, data, actions, states, permissions, responsive behavior and acceptance criteria.
