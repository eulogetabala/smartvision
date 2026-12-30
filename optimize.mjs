// Optimise les images : public/images/**/*.{jpg,png} -> .webp, et vignettes pour l'anneau 3D.
import sharp from 'sharp';
import { readdir, mkdir, unlink } from 'node:fs/promises';
const root = 'public/images';
await mkdir('public/ring', { recursive: true });
for (const dir of ['portfolio', 'team', 'misc', 'video', 'blog', 'clients']) {
  for (const f of await readdir(`${root}/${dir}`)) {
    if (!/\.(jpe?g|png)$/i.test(f)) continue;
    const src = `${root}/${dir}/${f}`, name = f.replace(/\.\w+$/, '');
    const max = dir === 'team' ? 800 : 1400;
    await sharp(src).resize({ width: max, withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${root}/${dir}/${name}.webp`);
    if (dir === 'portfolio' || name === 'cese-spot' || name === 'ciar-afforestation')
      await sharp(src).resize(768, 512, { fit: 'cover', position: dir === 'portfolio' ? 'top' : 'centre' }).webp({ quality: 74 }).toFile(`public/ring/${name}.webp`);
    await unlink(src);
  }
}
