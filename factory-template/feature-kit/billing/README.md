# Feature Kit — billing

## Purpose
Payments and plans.

## Scope
plans, entitlements, checkout, webhook verification, idempotency, lifecycle, access control, failure states.

## Contract
- Inputs: approved PRD/feature task, design tokens, data/auth architecture.
- Dependencies: resolve from `registry/kit-registry.json`.
- Outputs: implementation + tests + docs + integration notes.
- Required states: loading, empty, error, success, disabled and permission states where applicable.
- Responsive: desktop/tablet/mobile behavior must be explicit.
- Accessibility: keyboard/focus/labels/semantics required.
- Security: validate trust boundaries and authorization.

## Status
`TEMPLATE_REFERENCE` in the generic Factory until this kit is implemented and verified inside the starter/project. Do not claim production verification without test evidence.
