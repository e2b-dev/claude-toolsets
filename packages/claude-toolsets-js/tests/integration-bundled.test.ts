import { afterAll, expect, test } from 'bun:test';
import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// An app that bundles the module that sets the tag: ../package.json from the bundle is the app's own.
const app = join(import.meta.dir, '..', '.tmp-bundled-app');
afterAll(() => rmSync(app, { recursive: true, force: true }));

test("tags e2b-claude-toolsets without the app's version when bundled", async () => {
  mkdirSync(join(app, 'dist'), { recursive: true });
  writeFileSync(join(app, 'package.json'), JSON.stringify({ name: 'some-app', version: '9.9.9', type: 'module' }));
  const built = await Bun.build({
    entrypoints: [join(import.meta.dir, '..', 'src', 'sandbox.ts')],
    outdir: join(app, 'dist'),
    target: 'node',
    packages: 'external',
  });
  expect(built.success).toBe(true);

  const probe = `await import('./dist/sandbox.js'); const { ConnectionConfig } = await import('e2b'); console.log(new ConnectionConfig().headers['User-Agent']);`;
  const run = Bun.spawnSync(['node', '--input-type=module', '-e', probe], { cwd: app });
  const tokens = run.stdout.toString().trim().split(/\s+/);
  expect(tokens).toContain('e2b-claude-toolsets');
  expect(tokens.some((t) => t.includes('9.9.9'))).toBe(false);
});
