#!/usr/bin/env bash
set -euo pipefail
npm install
if [ ! -f .env.local ] && [ -f .env.example ]; then cp .env.example .env.local; fi
npx playwright install
npm run typecheck
npm run lint
npm run build
echo "SETUP PASS"
