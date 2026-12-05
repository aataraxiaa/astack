# AStack adaptations

The maintained source is original PStack in cursor/plugins. The initial translation tooling, native manifests, hooks, and tests reuse MIT-licensed work from Michael Denyer's pstack-claude at the exact commit recorded in `tools/provenance.json`. That repository is never fetched by the update pipeline.

| Layer | Source of truth | Update behavior |
| --- | --- | --- |
| Original workflows | `tools/upstream.json` | Fetch original source at an immutable commit and compare with the previous pin. |
| Mechanical translation | `tools/substitutions.json` | Apply named text rewrites and `pathRenames` to both old and new source before three-way comparison. |
| Deliberate divergence | `tools/forks.json` | Preserve non-overlapping edits; fail validation on conflicts or undeclared differences. |
| Maintenance instructions | `docs/maintenance.md`, `docs/maintenance-prompt.md`, `docs/workflow.md` | AStack owns the portable runbook, scheduler prompt, and diagrams. Host settings and credentials stay outside Git. |
| Native packaging | Harness manifests, marketplaces, hooks, `tools/generate.mjs` | Share one skills tree and validate each harness's packaging. |
| Public documentation and branding | `README.md`, `docs/assets/astack-logo.png` | AStack owns its installation guide and logo independently of upstream. |
| Release identity | `VERSION`, `CHANGES.md`, `tools/provenance.json` | AStack uses its own semver and records the upstream version and commit separately. |

The bootstrap retains the port reference's declared policy forks as well as its mechanical compatibility work. Those are visible in `tools/forks.json`; they are not represented as original PStack behavior. Review them individually before changing them rather than silently discarding mature workflows.

The `pathRenames` map translates upstream `skills/setup-pstack`, `skills/poteto-mode`, `skills/poteto-help`, and `agents/poteto-agent.md` into local `skills/setup-astack`, `skills/build`, `skills/build-help`, and `agents/build-agent.md`. Substitution file scopes keep their upstream paths. Generation, fork declarations, and sync reports use local paths. Unsafe paths or colliding destinations stop sync before it writes.

AStack uses the `astack:` plugin namespace and `astack-models.md` configuration. The main workflow is `build`, its wrapper is `build-agent`, and its help skill is `build-help`; model and routing setup uses `setup-astack`. Claude invokes `/astack:build` and `/astack:setup-astack`. Mechanical branding and workflow path renames are applied during upstream translation. Original PStack names remain in source attribution, upstream paths, and legacy checkpoint compatibility.

The Codex adapter uses available tools and model capabilities rather than assuming that every Codex surface exposes the same tool names. User and project instructions take precedence over all plugin guidance.

New functionality should be placed in the smallest applicable layer. Platform-specific preferences belong in the consuming project’s instructions. When fixing a portability defect, add a behavioral fixture to the existing tests and make the translation reproducible.

AStack owns `plugins/astack/skills/build/references/verification-drivers.md`. It centralizes instruction-based selection of local and installed plugin drivers and separates the active product checkout, editable driver source, and installed runtime cache. The creator, maintainer, help, and Codex mapping use this policy. External drivers stay in their own plugin source repository and use native installation.

Shared workflows omit platform-specific simulator cleanup commands and Swift examples. Cleanup follows the consuming project's toolchain instructions, and verification uses the shared driver-selection policy. Host compatibility guidance remains in place. These deliberate differences are recorded in `tools/forks.json`.

## PStack 0.15.51

The root upstream `plugin.json` and generated Claude adapter remain excluded: AStack owns both native manifests, hooks, and model mappings. Cursor-only make-bot-ui and automation configuration remain excluded. Upstream documentation is reconciled into the local command catalog and help. Nine new skills are included, including the statechart implementation and its original fixtures.

The retired orchestration CLI, its playbook, and fixed-format plan validator are removed with their exclusive tests. Multi-phase plans use the new upstream checklist; large programs route through figure-it-out. AStack preserves its stricter merge and writer-isolation policies in the shipping, babysit, and autopilot playbooks. Its watcher already supplies bounded deadlines, cursor-checked pagination, fork repository identity, and merge gates. Native model configuration remains authoritative rather than importing Cursor model slugs.

AStack now owns `plugins/astack/skills/why/references/epistemics.md`, retained for attributable human decisions after upstream removed the old why templates. Native transcript discovery remains in reflect, and shared skills are edited in their source repository rather than copied out of a plugin cache. `tools/check.sh` includes the new statechart suite.

Statechart has two small compatibility forks: a contextual result type for the frozen TypeScript compiler, and test fixtures that resolve macOS temporary paths and record the fake Java parent PID without requiring `ps`. The test assertions remain intact. The retired how-explainer and why-delegation model roles are removed because those upstream workflows no longer dispatch them.

Local maintenance and release acceptance use Codex only. `tools/runtime-smoke.mjs` never installs or invokes Claude; Claude-compatible packaging remains in the plugin and its structural checks. Host scheduling, native evidence, and cloud-job authorization remain outside Git.
