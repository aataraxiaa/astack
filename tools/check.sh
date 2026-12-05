#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
bun tools/generate.mjs --check
bun test tests/
(
  cd plugins/astack/skills/build/scripts
  bun install --frozen-lockfile
  bun run typecheck
  bun test watch-pr
)

(
  cd plugins/astack/skills/statechart/scripts
  bun install --frozen-lockfile
  node ../../build/scripts/node_modules/typescript/bin/tsc --project tsconfig.json --typeRoots ../../build/scripts/node_modules/@types
  bun run test
)
