import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

test('proxy file exists for route protection', () => {
  const proxyPath = path.join(projectRoot, 'src', 'proxy.ts');
  assert.equal(fs.existsSync(proxyPath), true, 'src/proxy.ts is missing');

  const proxyContent = fs.readFileSync(proxyPath, 'utf8');
  assert.match(proxyContent, /export function proxy\(/);
});

test('frontend env example defines api base url', () => {
  const envExamplePath = path.join(projectRoot, '.env.example');
  assert.equal(fs.existsSync(envExamplePath), true, '.env.example is missing');

  const envContent = fs.readFileSync(envExamplePath, 'utf8');
  assert.match(envContent, /^NEXT_PUBLIC_API_URL=/m);
});
