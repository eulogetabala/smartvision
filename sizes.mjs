// Dimensions des images, pour réserver leur place (pas de saut de mise en page).
import sharp from 'sharp';
import { readdir, writeFile } from 'node:fs/promises';
const out = {};
for (const d of ['portfolio', 'misc', 'video', 'blog']) for (const f of await readdir(`public/images/${d}`)) {
  if (!f.endsWith('.webp')) continue;
  const m = await sharp(`public/images/${d}/${f}`).metadata();
  out[`/images/${d}/${f}`] = { width: m.width, height: m.height };
}
await writeFile('src/data/sizes.json', JSON.stringify(out, null, 1));
