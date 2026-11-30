// Passive provenance only: no tracking, callbacks, runtime checks or usage restrictions.
import { realpathSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root = new URL('../', import.meta.url);
const manifestUrl = new URL('assets/game/build-origin.json', root);
const manifest = JSON.parse(await readFile(manifestUrl, 'utf8'));
export async function verifyProvenance() {
  const failures = [];
  for (const [file, expected] of Object.entries(manifest.files)) {
    const bytes = await readFile(new URL(file, root));
    const actual = createHash('sha256').update(bytes).digest('hex');
    if (expected !== actual) failures.push(`${file}: hash differs`);
  }
  for (const marker of manifest.markers) {
    const source = await readFile(new URL(marker.file, root), 'utf8');
    if (!source.includes(marker.value)) failures.push(`${marker.file}: origin marker missing`);
  }
  if (failures.length) throw new Error(failures.join('\n'));
  return Object.keys(manifest.files).length;
}
async function writeProvenance() {
  for (const file of Object.keys(manifest.files)) {
    manifest.files[file] = createHash('sha256').update(await readFile(new URL(file, root))).digest('hex');
  }
  await writeFile(manifestUrl, JSON.stringify(manifest, null, 2) + '\n');
}
if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (process.argv.includes('--write')) { await writeProvenance(); console.log('Updated passive origin manifest.'); }
  else console.log(`Verified ${await verifyProvenance()} file fingerprints and origin markers.`);
}
