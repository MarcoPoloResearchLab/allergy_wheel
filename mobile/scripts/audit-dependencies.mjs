// @ts-check
import { spawnSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';
import { FORGE_VERSION, verifyInstalledForge, installedForgeCopies } from './dependency-security-probes.mjs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const json = async (file) => JSON.parse(await readFile(path.join(root, file), 'utf8'));
const fail = (message) => { throw new Error(`Dependency audit: ${message}`); };
const lock = await json('package-lock.json');
if (lock.lockfileVersion !== 3 || !lock.packages) fail('lockfile schema is invalid.');
// Registry Forge qualification is required even when the advisory feed is empty.
const forgeLocations = Object.entries(lock.packages)
  .filter(([location]) => location.endsWith('node_modules/node-forge'));
if (forgeLocations.length === 0 || forgeLocations.some(([, selected]) => selected.link || selected.version !== FORGE_VERSION)) fail('Forge lockfile installations differ.');
const installedForge = installedForgeCopies(root);
if (JSON.stringify(installedForge) !== JSON.stringify(forgeLocations.map(([location]) => location).sort())) fail('Forge installed copies differ.');
for (const location of installedForge) {
  if ((await json(`${location}/package.json`)).version !== FORGE_VERSION) fail(`${location} installed version differs.`);
  try { verifyInstalledForge(path.join(root, location)); }
  catch (error) { fail(`${location} behavior failed: ${error.message}`); }
}
process.stdout.write(`Registry node-forge@${FORGE_VERSION}: every installed copy is behavior-qualified.\n`);
const result = spawnSync('npm', ['audit', '--json', ...process.argv.slice(2)], { cwd: root, encoding: 'utf8' });
if (result.error) throw result.error;
let report;
try { report = JSON.parse(result.stdout); } catch { fail('npm audit did not return JSON.'); }
if (![0, 1].includes(result.status) || report.error || report.auditReportVersion !== 2 ||
    !report.vulnerabilities || Array.isArray(report.vulnerabilities) || typeof report.vulnerabilities !== 'object' || !report.metadata?.vulnerabilities ||
    !Number.isInteger(report.metadata.vulnerabilities.total)) fail('npm audit failed or returned an invalid report.');
const severities = ['info', 'low', 'moderate', 'high', 'critical'];
const counts = report.metadata.vulnerabilities;
if ([...severities, 'total'].some((severity) => !Number.isInteger(counts[severity]) || counts[severity] < 0) ||
    severities.reduce((total, severity) => total + counts[severity], 0) !== counts.total ||
    Object.keys(report.vulnerabilities).length !== counts.total) fail('invalid vulnerability counts.');
if (counts.total > 0) {
  const advisories = Object.values(report.vulnerabilities).flatMap(({ via }) => Array.isArray(via) ? via : [])
    .filter((cause) => cause && typeof cause === 'object')
    .map((cause) => `${String(cause.url).split('/').at(-1)} (${cause.name})`);
  fail(`npm audit reported ${counts.total} vulnerable packages: ${[...new Set(advisories)].join(', ')}.`);
}
process.stdout.write('Dependency audit passed: npm audit reported no advisories.\n');
