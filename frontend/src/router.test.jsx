import { describe, it, expect, beforeEach } from 'vitest';
import { screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from './test/renderWithProviders';
import { mockMatchMedia } from './test/mockMatchMedia';
import { NAV_ITEMS } from './config/navItems';
import { siteName } from './config/env';

const ROUTES = NAV_ITEMS.map((item) => item.path);

describe('router', () => {
  it.each(NAV_ITEMS)('renders $label at $path', ({ label, path }) => {
    renderWithProviders({ initialEntries: [path] });
    expect(screen.getByRole('heading', { level: 1, name: label })).toBeInTheDocument();
  });

  it('redirects unknown paths to Home', () => {
    renderWithProviders({ initialEntries: ['/does-not-exist'] });
    expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeInTheDocument();
  });
});

describe('below-md navigation (360px)', () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  const openDrawer = async (user) => {
    await user.click(screen.getByRole('button', { name: 'Open navigation menu' }));
    const drawer = await waitFor(() => {
      const el = document.getElementById('mobile-nav');
      expect(el).not.toBeNull();
      return el;
    });
    return drawer;
  };

  it.each(ROUTES)('reaches every NAV_ITEMS link from %s by pointer', async (start) => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: [start] });

    for (const item of NAV_ITEMS) {
      const drawer = await openDrawer(user);
      const links = within(drawer).getAllByRole('link');
      expect(links.map((l) => l.textContent)).toEqual(NAV_ITEMS.map((i) => i.label));

      await user.click(within(drawer).getByRole('link', { name: item.label }));

      expect(
        await screen.findByRole('heading', { level: 1, name: item.label }),
      ).toBeInTheDocument();
      await waitFor(() => expect(document.title).toBe(`${item.label} | ${siteName}`));
      await waitFor(() => expect(document.getElementById('mobile-nav')).toBeNull());
    }
  });

  it.each(ROUTES)('reaches every NAV_ITEMS link from %s by keyboard', async (start) => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: [start] });

    for (const item of NAV_ITEMS) {
      screen.getByRole('button', { name: 'Open navigation menu' }).focus();
      await user.keyboard('{Enter}');
      const drawer = await waitFor(() => {
        const el = document.getElementById('mobile-nav');
        expect(el).not.toBeNull();
        return el;
      });

      const link = within(drawer).getByRole('link', { name: item.label });
      link.focus();
      expect(link).toHaveFocus();
      await user.keyboard('{Enter}');

      expect(
        await screen.findByRole('heading', { level: 1, name: item.label }),
      ).toBeInTheDocument();
      await waitFor(() => expect(document.getElementById('mobile-nav')).toBeNull());
    }
  });
});
