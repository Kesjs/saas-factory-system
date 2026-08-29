# Regression Gate

Factory updates are additive by default.

- Inventory existing files, skills, tasks, kits and docs before modification.
- Never silently delete a capability.
- Never replace a kit without migration notes.
- Compare before/after capability registries.
- Any intentional removal requires a documented decision and impacted-task update.
- Run smoke/build/tests after structural changes.

Rule: **No feature regression. No silent deletion. No replacement without migration.**
