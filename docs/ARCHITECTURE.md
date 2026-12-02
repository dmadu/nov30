# Architecture

## Overview
A static, public, responsive three-page website (Home '/', About Us '/about', Contact Us '/contact'). It is built as a React 19 single-page application in frontend/, with a shared layout and navigation menu, and needs no authentication, backend or database. Pages are bundled by Vite into static assets, served by any static host with an SPA history fallback, and linted and built by GitHub Actions CI. The Flask/PostgreSQL parts of the approved stack are deliberately not scaffolded: no backend/ folder, no API client and no auth code may be added until an approved requirement (for example a contact form) needs them, following the deferred conventions below.

## Technology Stack
- Node.js 20 LTS + npm 10 (lockfile frontend/package-lock.json committed; CI uses npm ci)
- React 19 + react-dom 19, JavaScript only (.js/.jsx), no TypeScript
- Vite 6 + @vitejs/plugin-react: build tool and dev server; the stack names none, and Vite gives dev/preview SPA history fallback and static output in frontend/dist/
- @mui/material 6 with @emotion/react and @emotion/styled (MUI's required style engine)
- @mui/icons-material 6: Menu icon for the mobile toggle only
- Tailwind CSS 3.4 + postcss + autoprefixer: layout and spacing utilities; v3 is pinned because corePlugins.preflight=false is required
- react-router-dom 7, used as a library via createBrowserRouter + RouterProvider
- ESLint 9 (flat config) + eslint-plugin-react, eslint-plugin-react-hooks, eslint-plugin-jsx-a11y: CI lint gate
- Prettier 3: formatting (printWidth 100, singleQuote, semi)
- Vitest 2 + @testing-library/react + @testing-library/user-event + @testing-library/jest-dom + jsdom: component tests for routing and navigation
- GitHub Actions: CI
- Deferred, not installed: Flask, Python 3.11, Flask-JWT-Extended, Flask-Bcrypt, SQLAlchemy, Flask-Migrate, PostgreSQL 16

## Folder Structure
- readme.md - existing file, kept and extended: folder structure, setup, dev/build/lint/test commands, SPA fallback deployment note
- .github/workflows/ci.yml - CI on push and pull_request; working-directory frontend: npm ci, npm run lint, npm test, npm run build; uploads frontend/dist as artifact 'site-dist'
- docs/responsive-checklist.md - Epic 3 verification checklist covering 3 pages x 360/768/1440px
- frontend/ - the whole SPA: package.json, vite.config.js, tailwind.config.js, postcss.config.js, eslint.config.js, .prettierrc, index.html, .env.example
- frontend/index.html - entry HTML; contains <meta name="viewport" content="width=device-width, initial-scale=1"> and <div id="root">
- frontend/public/ - static assets copied as-is (placeholder logo, favicon)
- frontend/src/main.jsx - bootstrap and provider stack (Epic 1)
- frontend/src/router.jsx - route table (Epic 1)
- frontend/src/theme/ - MUI theme (Epic 1)
- frontend/src/config/ - env access and navigation items (Epics 1-2)
- frontend/src/layouts/ - MainLayout (Epic 2)
- frontend/src/components/ - shared UI: NavBar, PageContainer, PlaceholderContent (Epics 2-3)
- frontend/src/pages/ - HomePage.jsx, AboutPage.jsx, ContactPage.jsx (Epic 3)
- frontend/src/styles/index.css - Tailwind directives only (@tailwind base/components/utilities)
- frontend/src/test/ - setup.js (jest-dom) and renderWithProviders helper; tests sit next to their component as *.test.jsx

## Data Model
- No persistent entities: no approved story stores or reads data, so there are no database tables, models or migrations.
- NavItem (static config, not persisted): label, path; exactly [{Home,'/'},{About Us,'/about'},{Contact Us,'/contact'}] in that order, defined only in src/config/navItems.js
- Future entities (for example ContactMessage) are added only when the Contact Us open question is resolved, as SQLAlchemy models in backend/app/models/ with Flask-Migrate migrations

## API Conventions
- No HTTP API exists or is called in the current scope; pages make no network requests and contain hard-coded placeholder content.
- Routing: client-side paths '/', '/about', '/contact' only, all public with no route guards; any unknown path redirects to '/' via <Navigate replace>.
- SPA fallback: the Vite dev server and `vite preview` serve index.html for deep links; any production host must rewrite all non-asset paths to /index.html (documented in readme.md).
- Deferred backend rule: Flask JSON-only REST under /api/v1/<plural-kebab-resource>, snake_case JSON keys, standard HTTP status codes.
- Deferred backend rule: errors use the shape {"error": {"code": "UPPER_SNAKE", "message": str, "details": object|null}}.
- Deferred backend rule: auth uses a JWT Bearer header (Flask-JWT-Extended) only on non-public endpoints; any future public contact endpoint stays unauthenticated with server-side validation.
- Deferred frontend rule: the base URL comes from VITE_API_BASE_URL, and the only HTTP client is src/api/client.js (fetch wrapper), created together with the first endpoint.

## Coding Standards
- Naming: components and pages use PascalCase .jsx with one default-exported component per file (pages end in 'Page'); hooks are useX.js; config and utils are camelCase .js; named exports for non-components.
- Styling split: MUI for interactive and typographic components (AppBar, Toolbar, Button, IconButton, Drawer, List, Typography); Tailwind className utilities for layout and spacing only. No custom CSS files, no inline style objects, no Tailwind on MUI internals; use the sx prop only for theme-token values.
- Breakpoints: MUI theme and Tailwind screens share one scale (sm 600, md 768, lg 1200, xl 1536). The nav switches at md: inline menu at 768px and above, Drawer toggle below. Never use fixed widths over 360px; use max-w and w-full.
- Accessibility: semantic landmarks (<header> from AppBar, <nav aria-label="Main">, <main id="main-content">); exactly one h1 per page via Typography variant h1/component h1; the toggle has aria-label="Open navigation menu", aria-expanded and aria-controls; NavLink provides aria-current; all controls are keyboard reachable.
- Each page sets its document title with React 19's native <title> element: '<Page> | {siteName}'.
- Error handling: no console errors or warnings allowed; the router has an errorElement that renders a simple MUI fallback message; ESLint must pass with zero warnings (--max-warnings 0).
- Logging: no console.log in committed code (ESLint no-console: error); there is no logging infrastructure in scope.
- Testing: Vitest + Testing Library; each page test asserts its h1 and the presence of NavBar; NavBar tests assert the 3 labels in order, the active state and the mobile toggle open/close via matchMedia mocks; all tests render through renderWithProviders.

## Shared Components
- frontend/src/main.jsx - the single provider stack: StrictMode > StyledEngineProvider injectFirst > ThemeProvider(theme) > CssBaseline > RouterProvider; imports styles/index.css
- frontend/tailwind.config.js - content ['./index.html','./src/**/*.{js,jsx}'], corePlugins.preflight=false (CssBaseline is the reset), screens matching the shared breakpoint scale
- frontend/src/theme/theme.js - createTheme with the shared breakpoints and a neutral placeholder palette and typography; the only place for colors and fonts
- frontend/src/router.jsx - createBrowserRouter: one layout route (element MainLayout, errorElement) with children index→HomePage, 'about'→AboutPage, 'contact'→ContactPage, '*'→Navigate '/'
- frontend/src/config/env.js - the only reader of import.meta.env; exports siteName = VITE_SITE_NAME || 'Organization Name' (listed in .env.example)
- frontend/src/config/navItems.js - NAV_ITEMS array, the single source for menu labels and paths
- frontend/src/layouts/MainLayout.jsx - NavBar plus <main id="main-content"> containing <Outlet/>; no footer
- frontend/src/components/NavBar.jsx - MUI AppBar/Toolbar showing the siteName placeholder brand; maps NAV_ITEMS to MUI Button component={NavLink} (end on '/') with an active style; below md shows an IconButton(MenuIcon) opening a Drawer (id 'mobile-nav') whose List of NavLinks closes on click; breakpoint via useMediaQuery(theme.breakpoints.up('md'))
- frontend/src/components/PageContainer.jsx - props title, children; renders <title>, the h1 Typography and a responsive Tailwind wrapper (mx-auto w-full max-w-5xl px-4 py-8 md:px-8); every page uses it
- frontend/src/components/PlaceholderContent.jsx - a clearly labelled 'Placeholder content - pending client input' block used until real content arrives
- frontend/src/test/renderWithProviders.jsx - renders a component inside theme providers and createMemoryRouter with the app routes at a given initialEntries path
