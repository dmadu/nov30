import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cleanup, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { NAV_ITEMS } from '../config/navItems';
import { renderWithProviders } from '../test/renderWithProviders';
import { mockMatchMedia, resetMatchMedia } from '../test/mockMatchMedia';

const EXPECTED_LABELS = ['Home', 'About Us', 'Contact Us'];
const TOGGLE_NAME = /open navigation menu/i;

const renderAt = (path) => renderWithProviders({ initialEntries: [path] });

const getMainNav = () => screen.getByRole('navigation', { name: 'Main' });

let consoleErrorSpy;
let consoleWarnSpy;

beforeEach(() => {
  consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
  try {
    // Unmount inside the spied window so unmount-time warnings are caught too.
    cleanup();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
    expect(consoleWarnSpy).not.toHaveBeenCalled();
  } finally {
    consoleErrorSpy.mockRestore();
    consoleWarnSpy.mockRestore();
    resetMatchMedia();
  }
});

describe('NavBar config', () => {
  it('defines exactly Home, About Us and Contact Us in order', () => {
    expect(NAV_ITEMS.map((item) => item.label)).toEqual(EXPECTED_LABELS);
    expect(NAV_ITEMS.map((item) => item.path)).toEqual(['/', '/about', '/contact']);
  });
});

describe('NavBar on desktop (md and up)', () => {
  beforeEach(() => {
    mockMatchMedia(true);
  });

  it('renders exactly three links in the Main nav in the expected order', async () => {
    renderAt('/');

    await screen.findByRole('heading', { level: 1 });
    const links = within(getMainNav()).getAllByRole('link');

    expect(links).toHaveLength(3);
    expect(links[0]).toHaveAccessibleName('Home');
    expect(links[1]).toHaveAccessibleName('About Us');
    expect(links[2]).toHaveAccessibleName('Contact Us');
    links.forEach((link, index) => {
      expect(link).toHaveAttribute('href', NAV_ITEMS[index].path);
    });
  });

  it('does not render the mobile toggle', async () => {
    renderAt('/');

    await screen.findByRole('heading', { level: 1 });
    expect(screen.queryByRole('button', { name: TOGGLE_NAME })).not.toBeInTheDocument();
  });

  it('marks only the current page link as active', async () => {
    renderAt('/about');

    await screen.findByRole('heading', { level: 1 });
    const nav = getMainNav();

    expect(within(nav).getByRole('link', { name: 'About Us' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getByRole('link', { name: 'Home' })).not.toHaveAttribute('aria-current');
    expect(within(nav).getByRole('link', { name: 'Contact Us' })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('navigates client-side when a menu link is clicked', async () => {
    const user = userEvent.setup();
    renderAt('/');

    const homeHeading = await screen.findByRole('heading', { level: 1 });
    const homeHeadingText = homeHeading.textContent.trim();
    expect(homeHeadingText).not.toBe('');
    expect(homeHeading).not.toHaveTextContent(/about us/i);
    expect(within(getMainNav()).getByRole('link', { name: 'Home' })).toHaveAttribute(
      'aria-current',
      'page',
    );

    await user.click(within(getMainNav()).getByRole('link', { name: 'About Us' }));

    await waitFor(() => {
      expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/about us/i);
    });
    expect(screen.getByRole('heading', { level: 1 }).textContent.trim()).not.toBe(
      homeHeadingText,
    );
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(within(getMainNav()).getByRole('link', { name: 'About Us' })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(getMainNav()).getByRole('link', { name: 'Home' })).not.toHaveAttribute(
      'aria-current',
    );
  });
});

describe('NavBar on mobile (below md)', () => {
  beforeEach(() => {
    mockMatchMedia(false);
  });

  const openDrawer = async (user) => {
    const toggle = screen.getByRole('button', { name: TOGGLE_NAME });
    await user.click(toggle);
    await waitFor(() => {
      expect(document.getElementById('mobile-nav')).toBeInTheDocument();
    });
    const drawer = document.getElementById('mobile-nav');
    await within(drawer).findAllByRole('link');
    return { toggle, drawer };
  };

  it('renders an accessible, collapsed toggle instead of inline links', async () => {
    renderAt('/');

    await screen.findByRole('heading', { level: 1 });
    const toggle = screen.getByRole('button', { name: TOGGLE_NAME });

    expect(toggle).toHaveAttribute('aria-label', 'Open navigation menu');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-nav');
    EXPECTED_LABELS.forEach((label) => {
      expect(screen.queryByRole('link', { name: label })).not.toBeInTheDocument();
    });
  });

  it('opens the Drawer with all three links when the toggle is clicked', async () => {
    const user = userEvent.setup();
    renderAt('/');

    await screen.findByRole('heading', { level: 1 });
    const { toggle, drawer } = await openDrawer(user);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    const links = within(drawer).getAllByRole('link');
    expect(links).toHaveLength(3);
    expect(links[0]).toHaveAccessibleName('Home');
    expect(links[1]).toHaveAccessibleName('About Us');
    expect(links[2]).toHaveAccessibleName('Contact Us');
    links.forEach((link, index) => {
      expect(link).toHaveAttribute('href', NAV_ITEMS[index].path);
    });
  });

  it('navigates and closes the Drawer when a link is selected', async () => {
    const user = userEvent.setup();
    renderAt('/');

    await screen.findByRole('heading', { level: 1 });
    const { drawer } = await openDrawer(user);

    await user.click(within(drawer).getByRole('link', { name: 'Contact Us' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: /contact us/i }),
    ).toBeInTheDocument();

    await waitFor(() => {
      EXPECTED_LABELS.forEach((label) => {
        expect(screen.queryByRole('link', { name: label })).not.toBeInTheDocument();
      });
    });
    await waitFor(() => {
      expect(screen.getByRole('button', { name: TOGGLE_NAME })).toHaveAttribute(
        'aria-expanded',
        'false',
      );
    });
  });
});
