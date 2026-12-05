# Local Codex release checks

Set `ASTACK_ARTIFACTS_DIR` to an absolute directory outside every Git checkout. Install the exact candidate through Codex's native plugin mechanism on the local host, then run:

```sh
bun tools/runtime-smoke.mjs "$ASTACK_ARTIFACTS_DIR/runtime"
```

The test requires an authenticated local Codex CLI. It preserves responses and a result summary outside the repository. It fails unless Codex reads this release's installed `bro` skill from its native plugin cache, completes the requested rewrite, and identifies the path it used. A completed answer without a successful installed-skill read does not pass.

The request is read-only and forbids delegation, file edits, and other workflows. Use an isolated profile or temporary marketplace source, compare the installed content with the candidate, and restore host settings afterwards. A matching version alone is insufficient.

Claude compatibility remains in the distributable plugin. Claude installation, authentication, and execution are not part of this maintenance or release gate. Shared packaging and hook contracts remain covered by repository tests. The default maintenance workflow runs locally and does not provision cloud installations or cloud test jobs.

This is installed-skill execution evidence, not proof of every workflow. Changes to particular workflows need focused evidence. Delegation changes need a dispatch check; lifecycle changes need update/reload/rollback checks. Verify instruction changes in a fresh Codex session, and distinguish completed checks from untested surfaces.

The optional self-hosted publication workflow takes an operator-owned checker with the plugin directory and evidence directory as arguments. If separately commissioned, it must satisfy this Codex contract. It is not enabled by local maintenance setup. See [maintenance setup](maintenance.md).
