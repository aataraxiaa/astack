import { test, expect } from 'bun:test';
import { mkdtempSync, writeFileSync, existsSync, rmSync, readFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';

for (const loaded of [true, false]) {
  test(`local runtime gate ${loaded ? 'accepts installed skill evidence without Claude' : 'rejects completion without installed skill evidence'}`, () => {
    const dir = mkdtempSync(join(tmpdir(), 'astack-runtime-test-'));
    try {
      const version = readFileSync(new URL('../VERSION', import.meta.url), 'utf8').trim();
      const skill = `/plugins/cache/astack/astack/${version}/skills/bro/SKILL.md`;
      const events = [
        ...(loaded ? [{type:'item.completed', item:{type:'command_execution', exit_code:0, command:`cat ${skill}`, aggregated_output:'name: bro'}}] : []),
        {type:'item.completed', item:{type:'agent_message', text:`We should use the existing implementation. ${skill}`}},
        {type:'turn.completed'},
      ];
      writeFileSync(join(dir, 'codex'), `#!${process.execPath}\nconsole.log(process.argv.includes('--version') ? 'codex test' : ${JSON.stringify(events.map(e => JSON.stringify(e)).join('\n'))});\n`, {mode:0o755});
      const trap = join(dir, 'claude-called');
      writeFileSync(join(dir, 'claude'), `#!${process.execPath}\nrequire('node:fs').writeFileSync(${JSON.stringify(trap)}, 'called'); process.exit(1);\n`, {mode:0o755});
      const result = spawnSync(process.execPath, ['tools/runtime-smoke.mjs', join(dir, 'reports')], {encoding:'utf8', env:{...process.env, PATH:`${dir}:${process.env.PATH}`}, timeout:20000});
      expect(result.error).toBeUndefined();
      expect(result.status === 0).toBe(loaded);
      expect(existsSync(trap)).toBe(false);
      expect(existsSync(join(dir, 'reports/result.json'))).toBe(loaded);
      if (!loaded) expect(result.stderr).toContain("Codex did not read this release's installed skill");
    } finally { rmSync(dir, {recursive:true, force:true}); }
  });
}
