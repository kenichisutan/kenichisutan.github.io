// GitHub Pages can't send headers, so each generated page gets a CSP <meta> with hashes of its inline scripts.
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const OUTPUT_DIR = '.output/public';
const EXECUTABLE_TYPES = new Set(['', 'text/javascript', 'application/javascript', 'module', 'importmap']);
const INLINE_SCRIPT = /<script(?![^>]*\ssrc=)([^>]*)>([\s\S]*?)<\/script>/gi;

function scriptType(attributes) {
  const match = /\stype=["']?([^"'\s>]+)/i.exec(attributes);
  return match ? match[1].toLowerCase() : '';
}

function inlineScriptHashes(html) {
  const hashes = new Set();
  for (const [, attributes, body] of html.matchAll(INLINE_SCRIPT)) {
    if (!EXECUTABLE_TYPES.has(scriptType(attributes))) continue;
    hashes.add(`'sha256-${createHash('sha256').update(body).digest('base64')}'`);
  }
  return [...hashes];
}

function buildPolicy(hashes) {
  return [
    "default-src 'self'",
    `script-src 'self' 'wasm-unsafe-eval' ${hashes.join(' ')}`.trim(),
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data:",
    "media-src 'self'",
    "font-src 'self'",
    "connect-src 'self'",
    "worker-src 'self' blob:",
    "frame-src 'none'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'none'",
    'upgrade-insecure-requests',
  ].join('; ');
}

async function* htmlFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* htmlFiles(path);
    else if (entry.name.endsWith('.html')) yield path;
  }
}

async function main() {
  let count = 0;
  for await (const path of htmlFiles(OUTPUT_DIR)) {
    const html = await readFile(path, 'utf8');
    if (html.includes('http-equiv="Content-Security-Policy"')) continue;
    const meta = `<meta http-equiv="Content-Security-Policy" content="${buildPolicy(inlineScriptHashes(html))}">`;
    const updated = html.replace(/<head([^>]*)>/i, `<head$1>${meta}`);
    if (updated === html) throw new Error(`No <head> found in ${path}`);
    await writeFile(path, updated);
    count += 1;
  }
  console.log(`apply-csp: added CSP to ${count} page(s).`);
}

await main();
