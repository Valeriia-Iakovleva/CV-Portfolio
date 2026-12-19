# Valeriia Iakovleva — CV & Portfolio

A multilingual portfolio presenting my professional experience, digital solutions and ongoing development in English, Polish and Ukrainian.

**[View the live portfolio](https://valeriia-iakovleva.github.io/CV-Portfolio/)** · [English](https://valeriia-iakovleva.github.io/CV-Portfolio/en/) · [Polski](https://valeriia-iakovleva.github.io/CV-Portfolio/pl/) · [Українська](https://valeriia-iakovleva.github.io/CV-Portfolio/uk/)

Built with Astro, TypeScript and CSS. Deployed on GitHub Pages.

## Development

Requires Node.js 24 and npm.

```sh
npm ci
npm run dev
```

Open the development URL at `/CV-Portfolio/`. To validate before submitting a change:

```sh
npm run check
npm run build
npm run test:site
npm run test:html
```

## Structure

| Path | Purpose |
| --- | --- |
| `src/content/` | Shared facts and translated content |
| `src/pages/`, `src/components/`, `src/layouts/` | Page templates and components |
| `src/styles/` | Responsive and print styles |
| `scripts/` | Site regression checks |
| `docs/maintenance.md` | Content and review guidelines |

GitHub Actions validates pull requests and publishes successful builds from `main`.

