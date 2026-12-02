import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import { renderWithProviders } from './test/renderWithProviders.jsx';

const HOME_TITLE = 'Home';
const ABOUT_TITLE = 'About Us';
const CONTACT_TITLE = 'Contact Us';

async function expectSingleH1(name) {
  const heading = await screen.findByRole('heading', { level: 1, name });
  expect(heading).toBeInTheDocument();
  expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
}

describe('app routing', () => {
  let errorSpy;
  let warnSpy;

  beforeEach(() => {
    window.localStorage.clear();
    window.sessionStorage.clear();
    errorSpy = vi.spyOn(console, 'error');
    warnSpy = vi.spyOn(console, 'warn');
  });

  afterEach(() => {
    try {
      expect(errorSpy).not.toHaveBeenCalled();
      expect(warnSpy).not.toHaveBeenCalled();
    } finally {
      errorSpy.mockRestore();
      warnSpy.mockRestore();
    }
  });

  it("renders the Home page at '/'", async () => {
    const { router } = renderWithProviders({ initialEntries: ['/'] });
    await expectSingleH1(HOME_TITLE);
    expect(router.state.location.pathname).toBe('/');
  });

  it("renders the About Us page at '/about' without any session", async () => {
    const { router } = renderWithProviders({ initialEntries: ['/about'] });
    await expectSingleH1(ABOUT_TITLE);
    expect(router.state.location.pathname).toBe('/about');
  });

  it("renders the Contact Us page at '/contact' without any session", async () => {
    const { router } = renderWithProviders({ initialEntries: ['/contact'] });
    await expectSingleH1(CONTACT_TITLE);
    expect(router.state.location.pathname).toBe('/contact');
  });

  it("redirects unknown paths to '/' and shows the Home page", async () => {
    const { router } = renderWithProviders({ initialEntries: ['/does-not-exist'] });
    await expectSingleH1(HOME_TITLE);
    await waitFor(() => {
      expect(router.state.location.pathname).toBe('/');
    });
  });
});
