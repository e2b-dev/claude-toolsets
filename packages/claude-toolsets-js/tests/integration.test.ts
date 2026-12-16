import { expect, test } from 'bun:test';
import { ConnectionConfig } from 'e2b';
import packageJson from '../package.json' with { type: 'json' };
import '../src/index.ts';

test('tags sandbox API calls with the package name and version', () => {
  const userAgent = new ConnectionConfig().headers?.['User-Agent'] ?? '';
  expect(userAgent.split(/\s+/)).toContain(`e2b-claude-toolsets/${packageJson.version}`);
});
