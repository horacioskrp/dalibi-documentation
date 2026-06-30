# Dalibi — Documentation

Site de **documentation** de Dalibi (logiciel de gestion scolaire open source), propulsé par
**Nextra 4** (thème `nextra-theme-docs`) sur **Next.js**.

## Stack

- **Next.js 15** (App Router)
- **Nextra 4** + **nextra-theme-docs** (sidebar, recherche plein-texte, MDX, fil d'Ariane)
- **React 19**

## Démarrage

```bash
npm install
npm run dev      # http://localhost:3000
```

## Structure

- `content/` — pages de documentation en **MDX** + `_meta.js` (ordre et libellés de la sidebar).
- `app/layout.jsx` — thème docs (navbar, footer, recherche), via `nextra-theme-docs`.
- `app/[[...mdxPath]]/page.jsx` — route catch-all qui rend les pages MDX.
- `mdx-components.js` — composants MDX du thème.
- `next.config.mjs` — intégration Nextra (`withNextra`).

## Ajouter une page

1. Créer un fichier `content/ma-page.mdx` (avec un frontmatter `title`).
2. Référencer la page dans `content/_meta.js` pour la sidebar.

## Build

```bash
npm run build
npm run start
```

> Projet séparé du site vitrine (`dalibi-showcase`) afin d'isoler le thème Nextra et ses versions.
> Le site vitrine renvoie vers cette documentation.
