# Responsive Layout Checklist

Verification of the shared layout (MainLayout, NavBar, PageContainer, PlaceholderContent) and the Home, About Us and Contact Us pages at 360, 768 and 1440px.

## Verification method and date

- Date: 2025-06-02
- Code review of the layout, components, pages, `theme.js`, `tailwind.config.js` and `index.html`.
- Automated: Vitest test in `frontend/src/router.test.jsx` simulates below-md via `mockMatchMedia` and, from each route, opens the Drawer and activates Home, About Us and Contact Us by pointer and keyboard, asserting h1, document title and Drawer close.
- Manual (required): `npm run preview` in `frontend/`, browser responsive mode at 360, 768 and 1440px; check `document.documentElement.scrollWidth <= clientWidth`, readability, overlap and navigation.
- The agent making this change could not run a browser. Visual checks are therefore marked **Needs manual confirmation** until a reviewer records the actual result. No Pass value is recorded without evidence.

## Results

| Page | Route | Viewport | No horizontal scroll | Readable text | No overlap | Navigation | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | / | 360px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Collapsed Drawer: covered by Vitest; needs manual confirmation | No browser available to agent. Brand noWrap, h1 scaling and break-words fixes apply. |
| Home | / | 768px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Inline menu (md): needs manual confirmation | No browser available to agent. Toolbar gap fix applies. |
| Home | / | 1440px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Inline menu: needs manual confirmation | No browser available to agent. Content capped by max-w-5xl. |
| About Us | /about | 360px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Collapsed Drawer: covered by Vitest; needs manual confirmation | No browser available to agent. Same fixes as Home. |
| About Us | /about | 768px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Inline menu (md): needs manual confirmation | No browser available to agent. |
| About Us | /about | 1440px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Inline menu: needs manual confirmation | No browser available to agent. |
| Contact Us | /contact | 360px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Collapsed Drawer: covered by Vitest; needs manual confirmation | No browser available to agent. Same fixes as Home. |
| Contact Us | /contact | 768px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Inline menu (md): needs manual confirmation | No browser available to agent. |
| Contact Us | /contact | 1440px | Needs manual confirmation | Needs manual confirmation | Needs manual confirmation | Inline menu: needs manual confirmation | No browser available to agent. |

Reviewers: replace each value with Pass or Fail after checking, and add any defect to Notes.

## Assumptions

- Viewports 360, 768 and 1440px map to the shared scale: sm 600, md 768, lg 1200, xl 1536 (MUI theme and Tailwind screens). 360px is below sm (Drawer toggle). 768px equals md (inline menu). 1440px is between lg and xl (inline menu).
- `frontend/index.html` must keep `<meta name="viewport" content="width=device-width, initial-scale=1">`.
- Assumed browsers: current evergreen Chrome, Edge, Firefox and Safari.
- Supported browsers and devices remain an open question.

## Defects found and fixes

Found by code review (risks, not yet browser-confirmed):

1. Long brand name could push the toggle or menu off-screen at 360px and 768px. Fix: brand wrapped in `min-w-0 flex-1` with Typography `noWrap`; menu and toggle wrappers use `shrink-0`; Toolbar uses `gap-2 md:gap-4`.
2. Default MUI h1 (6rem) too large at 360px. Fix: smaller h1 base and `responsiveFontSizes` with sm/md/lg in `theme.js`.
3. Unbreakable words in placeholder text could overflow. Fix: `break-words min-w-0` on the PageContainer wrapper (inherited by PlaceholderContent).
4. Drawer paper width not bounded. Fix: Drawer nav uses `w-64 max-w-full`.

All fixes use Tailwind shared-scale utilities or MUI theme typography. No custom CSS, inline styles or fixed widths over 360px.
