import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

test('Cheso Video contributes only the shared Cheso Design component', async () => {
  const manifest = JSON.parse(await readFile(new URL('../package.json', import.meta.url), 'utf8'));
  const patch = await readFile(new URL(manifest.dsh.bundle.patch, new URL('../', import.meta.url)), 'utf8');
  assert.equal(manifest.name, 'dsh-cheso-video');
  assert.deepEqual(Object.keys(manifest.dependencies), ['dsh-cheso-design']);
  assert.equal(patch.trim(), '- insert:\n    - id: cheso\n      name: dsh-cheso-design');
});
