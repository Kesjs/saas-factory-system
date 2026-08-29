# TOOL REGISTRY — Selection & Installation Contract

## Tool classes
| Tool | Role | Default | Install/configure when | Notes |
|---|---|---|---|---|
| Next.js | App framework | REQUIRED for web starter | web app | App Router |
| TypeScript | type safety | REQUIRED | always for starter | strict mode |
| Tailwind CSS | styling | REQUIRED | web UI | tokens via CSS variables |
| shadcn/ui | UI primitives | RECOMMENDED | UI-heavy project / selected | compose, do not blindly copy |
| TanStack Query | server state | RECOMMENDED | async server state | use when server cache matters |
| TanStack Table | data tables | OPTIONAL | complex tables | avoid for simple lists |
| React Hook Form + Zod | forms/validation | RECOMMENDED | forms with nontrivial validation | schemas shared where appropriate |
| Supabase | DB/Auth/Storage | OPTIONAL | approved architecture | RLS mandatory for exposed tables |
| Resend + React Email | transactional email | OPTIONAL | email required | provider adapter preferred |
| Playwright | E2E/browser QA | REQUIRED for app projects | app with user flows | install browsers during setup |
| Vercel | deployment | OPTIONAL | selected deployment target | don't force vendor |
| 21st.dev | visual patterns | OPTIONAL | design research/selected patterns | external registry, not a universal dependency |
| Magic UI | animation/patterns | OPTIONAL | selected motion/pattern | prefer minimal motion |
| Impeccable | visual critique | OPTIONAL | visual QA if available | critique only |
| Figma | design collaboration | OPTIONAL | user/team selects | connector/capability, not npm |

## Installation rule
1. Detect current environment. 2. Read PRD and architecture. 3. Build capability plan. 4. Ask user for optional tools. 5. Install exact approved set. 6. Run baseline. 7. Freeze dependencies until a justified change request.

## Anti-bloat
Do not install a package because it is fashionable, because a component registry uses it, or because it might be useful later.
