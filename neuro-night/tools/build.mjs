import { verifyProvenance } from './provenance.mjs';
await verifyProvenance();
import { cp, mkdir, rm } from 'node:fs/promises';
const root = new URL('../', import.meta.url), dist = new URL('dist/', root);
await rm(dist, { recursive: true, force: true });
await mkdir(dist, { recursive: true });
for (const file of ['index.html', 'game', 'assets', 'LICENSE.md', 'CLINICAL-SOURCES.md']) {
  await cp(new URL(file, root), new URL(file, dist), { recursive: true });
}
console.log('Built static game in dist/');
