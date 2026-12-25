# Skinet

Landing page built with React, TypeScript and Vite.

## Run locally

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

Then open http://localhost:5173/skinet/.

## Scripts

- `npm run dev`: development server
- `npm run typecheck`: type check only
- `npm run build`: type check and build to `dist/`
- `npm run preview`: serve the production build

## Deployment

Every push to `main` deploys to https://gguemes99.github.io/skinet/ through
`.github/workflows/deploy.yml`. This needs **Settings > Pages > Source** set to
**GitHub Actions**.

## Structure

```
index.html            HTML entry point
public/               static files (favicon)
src/main.tsx          mounts the app
src/App.tsx           page layout
src/components/       Header, Welcome, Footer
src/styles/global.css colours and styles
```
