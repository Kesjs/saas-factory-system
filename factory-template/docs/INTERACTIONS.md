# INTERACTIONS.md

Comportements à définir explicitement (selon ce qui s'applique) : sidebar collapse,
sidebar mobile, drawer, dropdown, modal, toast, tooltip, recherche, command menu,
pagination, filtres, tri, sélection, drag & drop, autosave, confirmation, undo,
hover, focus, loading, error, empty state, raccourcis clavier.

## App Shell (si dashboard)
```
APP SHELL
├── Sidebar (Expanded, Collapsed, Mobile, Active item, Hover, Tooltip, Persistence)
├── Header (Search, Notifications, Profile, Breadcrumbs, Actions)
├── Main Content
└── Responsive Behavior
```
Ne jamais considérer une sidebar "terminée" simplement parce qu'elle est visuellement
présente — vérifier mobile réellement (voir `docs/LESSONS.md`).

## States (toute interface)
Loading, Empty, Error, Success, Disabled, Partial, Populated.
