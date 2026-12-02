# Build Plan

## Phase 1: Foundation: SPA scaffold, providers, routing, tests and CI

Goal: A developer can clone the repo, run npm ci, npm run dev, lint, test and build in frontend/. The app serves '/', '/about' and '/contact' as public placeholder routes under a shared layout route. Unknown paths redirect to '/'. CI lints, tests and builds every push and pull request and uploads the dist artifact.

- **1.1 Scaffold Vite + React 19 JavaScript project in frontend/** (stories: S37 1. Scaffold React 19 SPA with MUI and Tailwind CSS)
  Create frontend/ with the following:
- package.json: Node 20/npm 10; scripts dev, build, preview, lint, test, format. Add dependencies react 19, react-dom 19, react-router-dom 7, @mui/material 6, @mui/icons-material 6, @emotion/react, @emotion/styled. Add devDependencies vite 6, @vitejs/plugin-react, tailwindcss 3.4, postcss, autoprefixer, eslint 9 and plugins, prettier 3, vitest 2, the Testing Library packages and jsdom.
- vite.config.js with the react plugin.
- index.html with the viewport meta tag and div#root.
- .prettierrc (printWidth 100, singleQuote, semi).
- .env.example listing VITE_SITE_NAME.
- public/ with a placeholder logo and favicon.
- A minimal src/main.jsx rendering a placeholder root component.

Commit package-lock.json. Use JavaScript only (.js/.jsx). Do not add TypeScript, auth or backend packages.
- **1.2 Configure Tailwind, MUI theme and the provider stack** (stories: S37 1. Scaffold React 19 SPA with MUI and Tailwind CSS)
  Add the following files:
- frontend/tailwind.config.js: content ['./index.html','./src/**/*.{js,jsx}'], corePlugins.preflight=false, and screens sm 600 / md 768 / lg 1200 / xl 1536.
- frontend/postcss.config.js with tailwindcss and autoprefixer.
- frontend/src/styles/index.css with the @tailwind base/components/utilities directives only.
- frontend/src/theme/theme.js: createTheme with the same breakpoint values and a neutral placeholder palette and typography. This is the only place for colors and fonts.

Update src/main.jsx to import styles/index.css and wrap the app in StrictMode > StyledEngineProvider injectFirst > ThemeProvider(theme) > CssBaseline. The placeholder root should combine Tailwind layout classes with an MUI Typography or Button, to show the two style systems do not clash.
- **1.3 Add env and navigation config modules**
  Create the following config modules:
- frontend/src/config/env.js: the only reader of import.meta.env. It exports the named siteName = VITE_SITE_NAME || 'Organization Name'.
- frontend/src/config/navItems.js: exports the named NAV_ITEMS = [{label:'Home',path:'/'},{label:'About Us',path:'/about'},{label:'Contact Us',path:'/contact'}], in that exact order. It is the single source for menu labels and paths.

Make sure .env.example documents VITE_SITE_NAME.
- **1.4 Set up ESLint flat config and Prettier formatting** (stories: S39 3. Set up CI pipeline for linting and build)
  Create frontend/eslint.config.js (ESLint 9 flat config) using eslint-plugin-react, react-hooks and jsx-a11y, with browser globals, JSX support and no-console set to error. Wire the lint script to run with --max-warnings 0 over src. Add a format script using Prettier with frontend/.prettierrc. Make sure the existing source passes lint with zero warnings.
- **1.5 Create shared PageContainer and PlaceholderContent components**
  Create two shared components:
- frontend/src/components/PageContainer.jsx: props title and children. It renders React 19's native <title> as '<title> | {siteName}' (siteName from config/env.js), exactly one h1 via MUI Typography (variant h1, component h1), and a Tailwind wrapper 'mx-auto w-full max-w-5xl px-4 py-8 md:px-8' around children.
- frontend/src/components/PlaceholderContent.jsx: a clearly labelled 'Placeholder content - pending client input' block built with MUI Typography and Tailwind spacing.

Rules for both: one default export per file, no inline style objects, no custom CSS.
- **1.6 Configure router with layout route, placeholder pages and fallback** (stories: S38 2. Configure client-side routing for the three public pages)
  Create the routing pieces:
- frontend/src/router.jsx: exports the route definitions and a createBrowserRouter instance. It has one layout route with element MainLayout and an errorElement that renders a simple MUI fallback message. The children are index→HomePage, 'about'→AboutPage, 'contact'→ContactPage and '*'→<Navigate to='/' replace>. Export the route array separately so tests can reuse it.
- frontend/src/layouts/MainLayout.jsx: initially renders <main id="main-content"> containing <Outlet/>. The NavBar is added in phase 2.
- frontend/src/pages/HomePage.jsx, AboutPage.jsx and ContactPage.jsx: minimal placeholders using PageContainer with titles 'Home', 'About Us' and 'Contact Us'.

In main.jsx, render RouterProvider inside the provider stack. Do not add route guards. The Vite dev server and preview provide the SPA history fallback.
- **1.7 Set up Vitest, renderWithProviders and routing tests** (stories: S38 2. Configure client-side routing for the three public pages)
  Configure Vitest in frontend/vite.config.js: jsdom environment, setupFiles src/test/setup.js, globals. Wire the npm test script to run once (no watch mode).

Add the test support files:
- frontend/src/test/setup.js: registers jest-dom and includes a default window.matchMedia stub.
- frontend/src/test/renderWithProviders.jsx: renders inside StyledEngineProvider, ThemeProvider and CssBaseline, using createMemoryRouter with the app routes at a given initialEntries path.

Add src/router.test.jsx. It asserts that '/', '/about' and '/contact' render the matching h1, and that an unknown path redirects to the Home page. No console errors or warnings are allowed.
- **1.8 Add GitHub Actions CI and extend readme** (stories: S39 3. Set up CI pipeline for linting and build, S37 1. Scaffold React 19 SPA with MUI and Tailwind CSS)
  Create .github/workflows/ci.yml. It triggers on push and pull_request, uses Node 20 with npm cache, and sets working-directory to frontend. It runs npm ci, npm run lint, npm test and npm run build, then uploads frontend/dist as the artifact 'site-dist'. The job fails on any lint, test or build error.

Extend the existing readme.md (keep its current content) with:
- the folder structure from the architecture: frontend/src/components, pages, layouts, config, theme, test, plus docs/;
- prerequisites (Node 20 / npm 10) and setup;
- the dev, build, preview, lint, test and format commands;
- the .env.example usage;
- the SPA fallback deployment note, which says production hosts must rewrite all non-asset paths to /index.html.

Done when:
- In frontend/, npm ci, npm run dev, npm run lint (zero warnings), npm test and npm run build all succeed. The build writes static assets to frontend/dist/.
- frontend/index.html contains <meta name="viewport" content="width=device-width, initial-scale=1"> and <div id="root">.
- main.jsx uses this provider stack: StrictMode > StyledEngineProvider injectFirst > ThemeProvider > CssBaseline > RouterProvider.
- Tailwind preflight is disabled, and Tailwind screens match the MUI breakpoints (sm 600, md 768, lg 1200, xl 1536).
- The paths '/', '/about' and '/contact' each render their placeholder page with no auth guard.
- An unknown path redirects to '/'.
- Reloading on /about in dev or in vite preview loads the right page.
- Routing tests pass through renderWithProviders.
- .github/workflows/ci.yml runs npm ci, lint, test and build in frontend/ on push and pull_request, and uploads the 'site-dist' artifact.
- readme.md documents the folder structure, setup, dev/build/lint/test commands and the SPA fallback deployment note.
- There is no backend/ folder, no src/api/ and no auth code.

## Phase 2: Shared layout and responsive navigation

Goal: Every page shows a shared header with the site name and a navigation menu. The menu has Home, About Us and Contact Us, marks the active page, and navigates client-side. At 768px and above the items show inline. Below 768px they collapse behind an accessible toggle that opens a Drawer, which closes when a link is selected.

- **2.1 Build NavBar desktop menu and integrate into MainLayout** (stories: S40 1. Build shared layout with navigation menu)
  Create frontend/src/components/NavBar.jsx. It uses an MUI AppBar (giving the <header> landmark) and a Toolbar that shows the siteName placeholder brand from config/env.js. Inside is <nav aria-label="Main">, which maps NAV_ITEMS to MUI Button component={NavLink}, with the end prop on '/'. The active item gets a theme-token style via sx (for example an underline or a contrasting colour). Use Tailwind utilities for spacing and flex layout only. Do not use fixed widths over 360px.

Update frontend/src/layouts/MainLayout.jsx to render NavBar above <main id="main-content"><Outlet/></main>. Do not add a footer.
- **2.2 Add mobile toggle and Drawer to NavBar** (stories: S41 2. Make navigation menu responsive with a mobile toggle)
  Extend NavBar.jsx so it uses useMediaQuery(theme.breakpoints.up('md')) to pick a layout:
- At md (768px) and above: the inline buttons.
- Below md: an MUI IconButton with MenuIcon from @mui/icons-material, aria-label 'Open navigation menu', aria-expanded reflecting the open state, and aria-controls 'mobile-nav'.

The toggle opens an MUI Drawer with id 'mobile-nav'. The Drawer contains a List of NavLinks built from NAV_ITEMS, with aria-current on the active link, and it closes when a link is clicked or on backdrop/escape. All controls must be keyboard reachable. The page must not scroll horizontally at 360px.
- **2.3 Write NavBar and layout tests** (stories: S40 1. Build shared layout with navigation menu, S41 2. Make navigation menu responsive with a mobile toggle)
  Add frontend/src/components/NavBar.test.jsx, using renderWithProviders. Cover the following:
- Desktop (matchMedia mocked to match md+): exactly three links in the order Home, About Us, Contact Us.
- At '/about', the About Us link has aria-current='page'.
- Clicking a link with user-event changes the rendered h1 (client-side navigation).
- Mobile (matchMedia mocked to not match): the toggle is present with an aria-label and aria-expanded='false'. Clicking it sets aria-expanded='true' and shows all three links. Clicking 'Contact Us' renders the Contact Us h1 and closes the drawer.

Update the shared matchMedia helper in src/test if needed. There must be no console errors.

Done when:
- Lint (zero warnings), tests and build pass locally and in CI.
- MainLayout renders NavBar plus <main id="main-content"> with an Outlet, and no footer.
- The NavBar shows exactly 'Home', 'About Us' and 'Contact Us' in order, all taken from NAV_ITEMS.
- The active item is visually indicated and has aria-current='page'.
- Clicking a menu item changes the route without a full page reload.
- At 1440px the three items are inline with no horizontal scroll or overlap.
- At 768px all three links are inline and are not truncated.
- At 360px a toggle with aria-label 'Open navigation menu', aria-expanded and aria-controls='mobile-nav' opens a Drawer listing all three links.
- Selecting a link in the Drawer navigates and closes it.
- NavBar tests cover the label order, the active state, and the mobile toggle open/close via matchMedia mocks.

## Phase 3: Public pages and responsive verification

Goal: Visitors can open Home, About Us and Contact Us directly or from the menu, with no login. Each page shows its heading, its document title and clearly marked placeholder content inside the shared layout. All pages are verified at 360, 768 and 1440px, and the results are recorded in a repository checklist.

- **3.1 Implement Home page with placeholder content and test** (stories: S42 1. Implement public Home page)
  Complete frontend/src/pages/HomePage.jsx:
- Use PageContainer with title 'Home', which renders the h1 and the <title>.
- Add an introductory MUI Typography paragraph and PlaceholderContent.
- Use Tailwind layout utilities that work at 360/768/1440px.
- Make no network requests.

Add HomePage.test.jsx using renderWithProviders at '/'. It asserts the 'Home' h1, the NavBar navigation landmark, and the placeholder label. It also confirms no redirect happens without a session.
- **3.2 Implement About Us page with placeholder content and test** (stories: S43 2. Implement About Us page)
  Complete frontend/src/pages/AboutPage.jsx using PageContainer with title 'About Us', plus PlaceholderContent and responsive Tailwind layout utilities.

Add AboutPage.test.jsx using renderWithProviders. It asserts the 'About Us' h1 and the NavBar presence when opening '/about' directly. It also asserts that selecting 'About Us' in the menu from '/' opens the page.
- **3.3 Implement Contact Us page with placeholder section and test** (stories: S44 3. Implement Contact Us page)
  Complete frontend/src/pages/ContactPage.jsx using PageContainer with title 'Contact Us' and a single PlaceholderContent section. The placeholder notes that contact details or a form are pending client input. Do not add a form, an API client (src/api), a backend endpoint or VITE_API_BASE_URL.

Add ContactPage.test.jsx using renderWithProviders. It asserts the 'Contact Us' h1 and the NavBar presence when opening '/contact' directly. It also asserts that selecting 'Contact Us' in the menu opens the page.
- **3.4 Verify responsive layout and document checklist** (stories: S45 4. Verify responsive layout across all pages and viewports)
  Review MainLayout, NavBar, PageContainer and the three pages at 360, 768 and 1440px. Check for no horizontal scroll, readable text, no overlap of content or navigation, and that at 360px the collapsed menu reaches all three links and each opens the correct page. Fix any defects using only Tailwind responsive utilities (shared screens) or MUI theme breakpoints. Do not add custom CSS or inline styles.

Create docs/responsive-checklist.md with a table of 3 pages × 3 viewports. Each row records the scroll, readability, overlap and navigation checks, plus a note on the assumed browsers and breakpoints. Link the checklist from readme.md.

Done when:
- Lint (zero warnings), tests and build pass locally and in CI, and the 'site-dist' artifact is produced.
- Each page renders exactly one h1 ('Home', 'About Us', 'Contact Us') and the document title '<Page> | {siteName}'.
- Each page uses PageContainer and PlaceholderContent.
- Each page test asserts its h1 and the presence of the NavBar.
- The Contact Us page has no form, no network requests, and no backend or API code.
- No console errors or warnings appear in the dev server or in tests.
- docs/responsive-checklist.md records results for all 9 page × viewport combinations (360/768/1440px). It covers no horizontal scroll, readable text, no overlap, and mobile menu reachability at 360px.
- Any layout fixes use Tailwind responsive utilities or MUI breakpoints only.
