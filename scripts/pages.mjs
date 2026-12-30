// Prépare dist-pages/ pour GitHub Pages (site servi sous /smartvision/) et le publie avec --push.
// Les vidéos ne sont pas dans le dépôt : elles sont lues depuis smartvision.cg.
import { cpSync, rmSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const base = '/smartvision';
const out = 'dist-pages';
const roots = 'images|cut|hero|ring|_astro|favicon|og\\.png|sitemap|a-propos|services|portfolio|blog|contact|404';

rmSync(out, { recursive: true, force: true });
cpSync('dist', out, { recursive: true });
for (const f of readdirSync(out, { recursive: true })) {
  if (!/\.(html|css|js)$/.test(f)) continue;
  const path = `${out}/${f}`;
  writeFileSync(path, readFileSync(path, 'utf8')
    .replace(/(["'`])\/videos\//g, '$1https://smartvision.cg/videos/')
    .replace(new RegExp(`(["'\`(]|, )/(?=(?:${roots})\\b)`, 'g'), `$1${base}/`)
    .replace(/href="\/"/g, `href="${base}/"`));
}
writeFileSync(`${out}/.nojekyll`, ''); // sinon GitHub ignore le dossier _astro

if (process.argv.includes('--push')) {
  const remote = execFileSync('git', ['remote', 'get-url', 'origin']).toString().trim();
  const git = (...a) => execFileSync('git', a, { cwd: out, stdio: 'inherit' });
  git('init', '-q', '-b', 'gh-pages');
  git('add', '-A');
  git('commit', '-q', '-m', 'publication du site');
  git('push', '-f', remote, 'gh-pages');
  rmSync(`${out}/.git`, { recursive: true, force: true });
}
