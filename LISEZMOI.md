# Site Smart Vision Congo

    npm install
    npm run dev      # travail en local
    npm run build    # génère le dossier dist/

## Mise en ligne
Copier le contenu de `dist/` à la racine de l'hébergement, **en conservant le dossier `videos/`
déjà présent sur le serveur** (les témoignages SICOM en dépendent). Sauvegarder l'ancien site avant.

## Modifier les contenus
- Services, équipe, réalisations, vidéos, clients, coordonnées : `src/data/site.ts`
- Articles : `src/data/posts.json`
- Couleurs et styles : `src/styles/site.css`
- Anneau 3D : `src/motion/ring.ts`

## Portraits détourés
Ils sont dans `public/cut/` et `public/hero/` (PNG/WebP à fond transparent). Pour un nouveau membre, ajouter son portrait détouré dans `public/cut/` puis sa ligne dans `src/data/site.ts`.
