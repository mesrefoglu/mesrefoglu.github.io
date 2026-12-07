# mesrefoglu.github.io

Personal site of Liam Mesrefoglu: experience, projects and résumé, over a live double-pendulum simulation.

Built with React 19, TypeScript, Vite and Tailwind CSS v4.

## Development

```sh
npm install
npm run dev      # local dev server
npm run lint
npm run build    # type-check + production build into dist/
```

`npm run build` also prerenders the page (`src/entry-server.tsx` → `scripts/prerender.js`), so `dist/index.html` ships with the full content for search engines and link previews; React then hydrates it in the browser.

## Deploying

```sh
npm run deploy   # builds, then pushes dist/ to the gh-pages branch
```

## Layout

- `src/components/DoublePendulum.tsx` – canvas background; its color drives the `--pendulum-color` CSS variable used across the page
- `src/components/Experience.tsx`, `Projects.tsx` – content lives in the data arrays at the top of each file
- `public/` – logos, avatar and `resume.pdf`, served as-is
