<!-- ORIGINAL README CONTENT: keep the pre-existing readme.md text unchanged above this line. -->

## Folder structure

```
.
├── .github/workflows/ci.yml   # CI: npm ci, lint, test, build in frontend/; uploads frontend/dist as 'site-dist'
├── docs/                      # Project documentation (ARCHITECTURE.md, responsive checklist)
├── readme.md                  # This file
└── frontend/                  # The whole React 19 SPA (Vite, MUI, Tailwind CSS)
    ├── public/                # Static assets copied as-is (logo, favicon)
    ├── index.html             # Entry HTML with viewport meta and #root
    ├── .env.example           # Template for frontend/.env (VITE_SITE_NAME)
    └── src/
        ├── components/        # Shared UI components (NavBar, PageContainer, PlaceholderContent)
        ├── config/            # Env access (env.js) and navigation items (navItems.js)
        ├── layouts/           # Page layouts (MainLayout)
        ├── pages/             # Route pages (HomePage, AboutPage, ContactPage)
        ├── styles/            # index.css with Tailwind directives only
        ├── test/              # Vitest setup.js and renderWithProviders helper
        ├── theme/             # MUI theme (breakpoints, palette, typography)
        ├── main.jsx           # Bootstrap and provider stack
        └── router.jsx         # Route table
```

Tests live next to the component they cover as `*.test.jsx`.

## Prerequisites

- Node.js 20 LTS
- npm 10

## Setup

```bash
git clone <repository-url>
cd <repository-folder>/frontend
npm ci
```

`npm ci` installs the exact versions from the committed `frontend/package-lock.json`.

## Commands

Run all commands from the `frontend/` folder:

| Command           | Purpose                                                        |
| ----------------- | -------------------------------------------------------------- |
| `npm run dev`     | Start the Vite dev server with hot reload                      |
| `npm run build`   | Build the production bundle into `frontend/dist`               |
| `npm run preview` | Serve the built `frontend/dist` locally for a final check      |
| `npm run lint`    | Run ESLint with zero warnings allowed (`--max-warnings 0`)     |
| `npm test`        | Run the Vitest suite once (non-watch mode)                     |
| `npm run format`  | Format the code with Prettier                                  |

## Environment variables

1. Copy the example file: `cp .env.example .env` (inside `frontend/`).
2. Set `VITE_SITE_NAME` to the organization name shown in the navigation bar and page titles.

If `VITE_SITE_NAME` is unset, the site name defaults to `Organization Name`. The only reader of these variables is `src/config/env.js`.

`frontend/.env` is local only and is not committed; only `.env.example` is tracked.

## Continuous integration

`.github/workflows/ci.yml` runs on every push and pull request on `ubuntu-latest` with Node 20 (npm cache keyed on `frontend/package-lock.json`). In `frontend/` it runs `npm ci`, `npm run lint`, `npm test` and `npm run build`, in that order; any lint error or warning, test failure or build error fails the job. On success, `frontend/dist` is uploaded as the artifact `site-dist`.

## Deployment (SPA fallback)

The deployable output is `frontend/dist` (the CI artifact `site-dist`); upload its contents to any static host.

The app uses client-side routing (`/`, `/about`, `/contact`). The Vite dev and preview servers already serve `index.html` for deep links, but any production host must rewrite all non-asset paths to `/index.html`; otherwise reloading or opening a deep link such as `/about` returns a 404.
