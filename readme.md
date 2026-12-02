# Organization Website

Static, public, responsive three-page website (Home, About Us, Contact Us) built as a React 19 SPA with Vite, MUI and Tailwind CSS. No backend, database or authentication is in scope.

## Folder structure

- `.github/workflows/ci.yml` - CI: npm ci, lint, test, build; uploads `frontend/dist` as `site-dist`
- `docs/` - project documentation
- `frontend/` - the SPA (Vite, Tailwind, ESLint, Prettier config)
- `frontend/src/config/` - env access and navigation items
- `frontend/src/layouts/` - MainLayout
- `frontend/src/components/` - NavBar, PageContainer, PlaceholderContent
- `frontend/src/pages/` - HomePage, AboutPage, ContactPage
- `frontend/src/theme/` - MUI theme
- `frontend/src/test/` - test setup and helpers

## Setup

Requires Node.js 20 LTS and npm 10.

```
cd frontend
npm ci
cp .env.example .env
```

Set `VITE_SITE_NAME` in `.env` to change the brand text.

## Commands

Run in `frontend/`:

- `npm run dev` - dev server
- `npm run build` - production build to `frontend/dist/`
- `npm run preview` - serve the build locally
- `npm run lint` - ESLint, zero warnings allowed
- `npm test` - Vitest

## Testing

Component tests use Vitest and Testing Library and sit next to their component.

- Responsive verification: [docs/responsive-checklist.md](docs/responsive-checklist.md) (3 pages x 360/768/1440px).

## Deployment

Deploy `frontend/dist/` to any static host. The host must rewrite all non-asset paths to `/index.html` (SPA history fallback) so deep links such as `/about` and `/contact` work.
