#!/usr/bin/env bun
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { isAbsolute, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { agentSkills, publicSkills } from "./generate.mjs";

const root = fileURLToPath(new URL("..", import.meta.url));
const reports = resolve(process.argv[2] ?? "");
const rel = relative(root, reports);
assert(process.argv.length === 3 && (rel.startsWith("..") || isAbsolute(rel)), "Pass an evidence directory outside the repository");
mkdirSync(reports, { recursive: true });
const version = readFileSync(join(root, "VERSION"), "utf8").trim();
const plugin = join(root, "plugins/astack");

function run(name, command, args) {
  try {
    const output = execFileSync(command, args, { cwd: root, encoding: "utf8", timeout: 180000, maxBuffer: 16 * 1024 * 1024, stdio: ["ignore", "pipe", "pipe"] });
    writeFileSync(join(reports, name), output);
    return output;
  } catch (error) {
    writeFileSync(join(reports, name), `${error.stdout ?? ""}\n${error.stderr ?? ""}`);
    throw error;
  }
}

const codexVersion = run("codex-version.txt", "codex", ["--version"]).trim();

const codexEvents = run("codex.jsonl", "codex", [
  "exec", "--ephemeral", "--sandbox", "read-only", "--json",
  "This is a bounded AStack installation smoke test. Use the installed astack bro skill to rewrite this sentence plainly: We should leverage the existing implementation to facilitate a more robust outcome. Read the skill from its installed location and follow it. Do not edit files, run other workflows, or delegate. Finish with the rewritten sentence and the exact skill path you loaded.",
]).split("\n").filter(Boolean).map((line) => JSON.parse(line));
assert(codexEvents.some((e) => e.type === "turn.completed"), "Codex did not complete the invocation");
assert(!codexEvents.some((e) => e.type === "turn.failed"), "Codex invocation failed");
const skillPath = `/plugins/cache/astack/astack/${version}/skills/bro/SKILL.md`;
assert(codexEvents.some((e) => e.item?.type === "command_execution" && e.item.exit_code === 0 && e.item.command.includes(skillPath) && e.item.aggregated_output.includes("name: bro")), "Codex did not read this release's installed skill");
assert(codexEvents.some((e) => e.item?.type === "agent_message" && e.item.text.includes(skillPath)), "Codex did not identify the installed skill it used");
writeFileSync(join(reports, "result.json"), JSON.stringify({ version, codexVersion, skills: agentSkills(join(plugin, "skills")).length, publicCommands: publicSkills(join(plugin, "skills")).length, codex: "passed", scope: "local Codex installed bro invocation; not exhaustive workflow behavior" }, null, 2) + "\n");
console.log(`AStack ${version}: local Codex smoke check passed.`);
