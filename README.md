# Lamim Soluções Ambientais

Institutional website built with Vite and React.

## Development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
```

The Vite config uses `base: "./"` so the generated site works on GitHub Pages project URLs such as `https://<user>.github.io/<repo>/`.

## GitHub Pages

This repository includes `.github/workflows/deploy.yml`, which builds the site and deploys the `dist/` folder with GitHub Pages on every push to `main`.

After the repository is pushed to GitHub:

1. Open the repository settings.
2. Go to `Pages`.
3. Ensure the source is `GitHub Actions`.

The default project site URL for this repository is:

`https://augustolamim.github.io/lamim-solucoes-ambientais/`

## Before go-live

The site metadata is configured for the default GitHub Pages project URL. If the final public URL changes, update these files before publishing:

- `index.html`
- `public/robots.txt`
- `public/sitemap.xml`
