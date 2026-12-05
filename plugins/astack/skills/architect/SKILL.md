---
name: architect
description: "Sketch types, signatures, and module structure before code, then stay in the loop while implementation fills in. Use for /architect, 'architect this', 'design this', or non-trivial work where jumping to code would lock in the wrong shape."
---

# Architect

On Codex, read the [platform mapping](../build/references/codex-tools.md), including its per-skill notes, before following this skill.

Before writing code, trace every system the change touches, then sketch two different shapes for it (types, signatures, module boundaries) and pick the one where each piece of state has one owner, each task has one way to do it, and callers need to know least. Redesign instead of patching if workarounds repeat.

For a large or contested design, run the **arena** skill instead of sketching alone, using the `architect runners` role instead of `arena runners`.

Keep the caller usage, behavior contracts, interfaces, and responsibility assignments in the design artifact. When an accepted implementation deviation changes one, update the existing artifact and record its acceptance source before the next unit. Keep unaccepted disagreements visible.

## Models

Role defaults, stamped from `plugins/astack/models.json` (edit there, rerun `tools/generate.mjs`). A matching role line in the `astack-models.md` override sheet overrides each at runtime; `/setup-astack` writes it and lists its path per runtime.

- architect runners: `opus`, `fable`, `sonnet`

## Reasoning effort

A role value in the override sheet may name a reasoning effort after its model, as in `opus @xhigh`. Levels on Claude Code: `low`, `medium`, `high`, `xhigh`, `max`. Which ones apply depends on the model. A value without `@` takes the sheet's `default effort` line, a level or `session`, and `session` when the sheet has no such line. `session` sets no effort, so the dispatch is the usual one. Strip the suffix before reading the model: `inherit-parent` or `auto` still omits `model` at every level, and a model name is passed as `model`. On Claude Code, a level picks the effort agent from the `subagent_type` you would otherwise use. `astack:build-agent` becomes `subagent_type: "astack:build-agent-<level>"`. `general-purpose`, or no `subagent_type`, becomes `subagent_type: "astack:effort-<level>"`. The effort agents set only `effort`, so the model you pass still decides the model. On Codex, pass the level as `spawn_agent`'s `reasoning_effort` and keep the usual instructions.
