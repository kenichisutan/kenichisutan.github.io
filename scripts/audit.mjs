// Fails on any high/critical advisory unless its package is in audit-allowlist.json with an unexpired review.
import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

const BLOCKING = new Set(['high', 'critical']);

function runAudit() {
  try {
    return execFileSync('npm', ['audit', '--json'], { encoding: 'utf8', maxBuffer: 64 * 1024 * 1024 });
  } catch (error) {
    // npm audit exits non-zero whenever it finds anything; the JSON is still on stdout.
    if (error.stdout) return error.stdout;
    throw error;
  }
}

async function main() {
  const allowlist = JSON.parse(await readFile('audit-allowlist.json', 'utf8'));
  const { vulnerabilities } = JSON.parse(runAudit());
  const today = new Date().toISOString().slice(0, 10);
  const failures = [];
  const accepted = [];

  for (const [name, vulnerability] of Object.entries(vulnerabilities ?? {})) {
    if (!BLOCKING.has(vulnerability.severity)) continue;
    const entry = allowlist[name];
    if (!entry) failures.push(`${name} (${vulnerability.severity}): not allowlisted`);
    else if (entry.expires < today) failures.push(`${name}: allowlist entry expired on ${entry.expires}, review again`);
    else accepted.push(`${name} (until ${entry.expires})`);
  }

  if (accepted.length) console.log(`audit: accepted after review: ${accepted.join(', ')}`);
  if (failures.length === 0) {
    console.log('audit: no unreviewed high or critical advisories.');
    return;
  }
  console.error('audit: blocking advisories:');
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exitCode = 1;
}

await main();
