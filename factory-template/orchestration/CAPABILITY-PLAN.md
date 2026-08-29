# Capability Planning

## Required output
Create `registry/project-capabilities.json` with: tools, reason, status, install action, alternative, user approval, date.

## Procedure
- Read PRD, page inventory, architecture, database/auth requirements and design direction.
- Map requirements to tools/capabilities.
- Mark each REQUIRED / RECOMMENDED / OPTIONAL.
- Ask the user only about choices that materially change the product or environment.
- If user says “auto”, choose the documented recommendation and record it as an AUTO-DECISION.
- Resolve version compatibility before installation.
- Generate the setup task.

## Stop condition
No feature implementation until the capability plan is approved and the setup gate passes.
