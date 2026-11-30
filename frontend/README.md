# Frontend

React 19 single-page application using **Material UI (MUI v7)**, **Tailwind CSS v4** and
**React Router DOM v7**, built with **Vite**.

Requirements traceability: **REQ-001**, **REQ-003** (frontend foundation / stack setup).

This directory contains only the frontend foundation. No backend, API client,
authentication or feature pages are included here; those belong to other stories.

## Requirements

- Node.js **22 LTS** (see `.nvmrc`; minimum `>=20.19.0`, see `engines` in `package.json`)
- npm (bundled with Node.js)

## Install & run

```bash
cd frontend
nvm use            # optional, picks Node from .nvmrc
npm install        # first time; commit the generated package-lock.json
# or, for a clean install from the committed lockfile:
npm ci

npm run dev        # start Vite dev server (http://localhost:5173)
npm run build      # production build into dist/
npm run preview    # serve the production build locally (http://localhost:4173)
npm run lint       # run ESLint
```

`node_modules/` and `dist/` are git-ignored. The `package-lock.json` must be committed.

## Dependencies

| Package | Purpose |
| --- | --- |
| `react`, `react-dom` 19.x | UI framework |
| `@mui/material` 7.x | Core interactive components (officially supports React 19) |
| `@emotion/react`, `@emotion/styled` | Required MUI peer dependencies (style engine) |
| `react-router-dom` 7.x | Client-side routing |
| `tailwindcss` 4.x | Utility / layout CSS |
| `@tailwindcss/vite` | Official Tailwind build integration for Vite (required) |
| `vite`, `@vitejs/plugin-react` | Build tool and React plugin |
| `eslint`, `@eslint/js`, `eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`, `globals` | Linting (standard Vite React scaffold config) |

No other styling or state-management libraries are used.

## Folder structure

```
frontend/
├── index.html              # HTML shell, mounts #root
├── vite.config.js          # Vite + React + Tailwind plugins
├── eslint.config.js        # ESLint flat config
├── .nvmrc                  # Node version
└── src/
    ├── main.jsx            # Entry point; imports global CSS first
    ├── App.jsx             # Root providers (style engine -> theme -> router)
    ├── router/router.jsx   # Route definitions (createBrowserRouter)
    ├── components/         # Shared components (AppLayout)
    ├── pages/              # Placeholder pages (HomePage, NotFoundPage)
    ├── theme/theme.js      # Base MUI theme (extend in later stories)
    └── styles/index.css    # Tailwind imports + CSS layer order
```

### Routes

| Path | Page |
| --- | --- |
| `/` | `HomePage` (placeholder + coexistence demo) |
| `*` | `NotFoundPage` (catch-all) |

Add new routes as children of the layout route in `src/router/router.jsx`.

## Tailwind / MUI coexistence strategy

We use **CSS cascade layers** (single strategy, no `important`, no prefix, Preflight not disabled).

Layer order, lowest to highest priority:

```
@layer theme, base, mui, components, utilities;
```

- `theme` – Tailwind tokens
- `base` – Tailwind Preflight
- `mui` – all MUI/Emotion styles, including `CssBaseline` (via `<StyledEngineProvider enableCssLayer>`)
- `components` – reserved for project component classes
- `utilities` – Tailwind utilities

How this addresses each concern:

- **(a) Preflight vs. CssBaseline:** Preflight lives in `base`, MUI's `CssBaseline` and component
  base styles live in `mui`, which is higher. MUI's reset and component styles always win.
- **(b) Deterministic order:** The order is declared as the very first rule of
  `src/styles/index.css` (imported first in `main.jsx`) and repeated via `<GlobalStyles>` in
  `App.jsx`. With layers, priority depends on the declared layer order, not on the order
  `<style>`/`<link>` tags are injected, so dev and production behave identically.
- **(c) Utilities on MUI components:** `utilities` is above `mui`, so e.g.
  `<Button className="mt-4 normal-case">` reliably applies, without `!important`.
- **(d) MUI not broken by Tailwind:** Preflight rules (e.g. `button { background: transparent }`)
  are in a lower layer than MUI's component styles, so buttons, inputs etc. keep their themed
  look (padding, typography, radius, hover/focus states).

### Rules for developers

1. Use **Tailwind** for layout and spacing (`flex`, `grid`, `gap-*`, `p-*`, `m-*`, responsive
   prefixes). Use **MUI** for interactive components (buttons, inputs, dialogs, menus, ...).
2. Keep `import './styles/index.css'` as the first import in `src/main.jsx`.
3. Do not remove `enableCssLayer` from `StyledEngineProvider` or change the layer order.
4. Do not write unlayered global CSS: unlayered styles beat all layers and break the strategy.
   Put custom classes into `@layer components { ... }` in `index.css`.
5. Do not use `!important` utilities or Tailwind's `important` option; they are not needed.
6. Prefer MUI `sx`/theme for component-internal styling (state colors, variants) and Tailwind
   `className` for outer layout. Avoid styling the same property with both on one element.
7. **Design tokens:** `src/theme/theme.js` is the source of truth. Breakpoints are aligned with
   Tailwind defaults (sm 640, md 768, lg 1024, xl 1280). Primary/secondary colors are mirrored in
   the `@theme` block of `index.css` as `--color-primary` / `--color-secondary`; keep them in sync.

## Manual verification

No test runner is configured; verify manually:

1. **Clean install:** `rm -rf node_modules && npm ci` (or `npm install`) completes without errors
   and without `ERESOLVE` / peer-dependency warnings.
2. **Lint:** `npm run lint` passes.
3. **Build:** `npm run build` succeeds.
4. **Dev server:** `npm run dev`, open http://localhost:5173, browser console has no errors.
5. **Routing:**
   - `/` shows the "Welcome" home page.
   - `/anything-unknown` shows "Page not found".
   - Clicking "Missing page" / "Home" / "Back to home" navigates without a full page reload
     (Network tab shows no new document request).
6. **CSS coexistence** (on the home page):
   - (a) MUI `Button`s and `TextField` keep their themed look: padding, Roboto-like typography,
     border radius, hover and focus states.
   - (b) The dashed Tailwind box uses `flex`, `gap-4`, `p-4` correctly.
   - (c) The secondary button is offset by `mt-4` and its label is not uppercased (`normal-case`
     overrides MUI's `text-transform: uppercase`).
   - (d) In devtools, MUI rules appear under `@layer mui`, Tailwind rules under `@layer base` /
     `@layer utilities`, matching the order above.
7. **Production:** `npm run build && npm run preview`, open http://localhost:4173 and repeat
   steps 5 and 6.
