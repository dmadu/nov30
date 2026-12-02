import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { NAV_ITEMS } from '../config/navItems';
import { siteName } from '../config/env';
import { mockMatchMedia } from '../test/mockMatchMedia';
import { renderWithProviders } from '../test/renderWithProviders';

const TOGGLE_NAME = 'Open navigation menu';

const getToggle = () => screen.getByRole('button', { name: TOGGLE_NAME, hidden: true });

const getDrawer = () => document.getElementById('mobile-nav');

describe('NavBar on desktop (md and above)', () => {
  beforeEach(() => {
    mockMatchMedia(1024);
  });

  it('shows the site name', () => {
    renderWithProviders({ initialEntries: ['/'] });
    expect(screen.getByText(siteName)).toBeInTheDocument();
  });

  it('renders the inline links in NAV_ITEMS order and no toggle', () => {
    renderWithProviders({ initialEntries: ['/'] });
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const links = within(nav).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(NAV_ITEMS.map((item) => item.label));
    expect(screen.queryByRole('button', { name: TOGGLE_NAME })).not.toBeInTheDocument();
  });

  it('marks only the current page link as active', () => {
    renderWithProviders({ initialEntries: ['/about'] });
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const about = NAV_ITEMS.find((item) => item.path === '/about');
    const home = NAV_ITEMS.find((item) => item.path === '/');
    expect(within(nav).getByRole('link', { name: about.label })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(nav).getByRole('link', { name: home.label })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('navigates client-side when an inline link is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });
    const nav = screen.getByRole('navigation', { name: 'Main' });
    const contact = NAV_ITEMS.find((item) => item.path === '/contact');
    await user.click(within(nav).getByRole('link', { name: contact.label }));
    expect(within(nav).getByRole('link', { name: contact.label })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/contact/i);
  });
});

describe('NavBar on mobile (below md)', () => {
  beforeEach(() => {
    mockMatchMedia(360);
  });

  it('renders only the accessible toggle', () => {
    renderWithProviders({ initialEntries: ['/'] });
    const toggle = screen.getByRole('button', { name: TOGGLE_NAME });
    expect(toggle).toHaveAttribute('aria-controls', 'mobile-nav');
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Main' })).not.toBeInTheDocument();
    expect(getDrawer()).not.toBeInTheDocument();
  });

  it('opens the Drawer listing all NAV_ITEMS in order', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });
    await user.click(screen.getByRole('button', { name: TOGGLE_NAME }));
    expect(getToggle()).toHaveAttribute('aria-expanded', 'true');
    const drawer = getDrawer();
    expect(drawer).toBeInTheDocument();
    const links = within(drawer).getAllByRole('link');
    expect(links.map((link) => link.textContent)).toEqual(NAV_ITEMS.map((item) => item.label));
  });

  it('marks the active Drawer link with aria-current', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/about'] });
    await user.click(screen.getByRole('button', { name: TOGGLE_NAME }));
    const drawer = getDrawer();
    const about = NAV_ITEMS.find((item) => item.path === '/about');
    const home = NAV_ITEMS.find((item) => item.path === '/');
    expect(within(drawer).getByRole('link', { name: about.label })).toHaveAttribute(
      'aria-current',
      'page',
    );
    expect(within(drawer).getByRole('link', { name: home.label })).not.toHaveAttribute(
      'aria-current',
    );
  });

  it('navigates and closes the Drawer when a link is clicked', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });
    await user.click(screen.getByRole('button', { name: TOGGLE_NAME }));
    const contact = NAV_ITEMS.find((item) => item.path === '/contact');
    await user.click(within(getDrawer()).getByRole('link', { name: contact.label }));
    await waitFor(() => expect(getDrawer()).not.toBeInTheDocument());
    expect(getToggle()).toHaveAttribute('aria-expanded', 'false');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/contact/i);
  });

  it('closes the Drawer on Escape and returns focus to the toggle', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });
    const toggle = screen.getByRole('button', { name: TOGGLE_NAME });
    await user.click(toggle);
    expect(getDrawer()).toBeInTheDocument();
    await user.keyboard('{Escape}');
    await waitFor(() => expect(getDrawer()).not.toBeInTheDocument());
    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    await waitFor(() => expect(toggle).toHaveFocus());
  });

  it('closes the Drawer on backdrop click', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });
    await user.click(screen.getByRole('button', { name: TOGGLE_NAME }));
    const backdrop = getDrawer().querySelector('.MuiBackdrop-root');
    expect(backdrop).not.toBeNull();
    await user.click(backdrop);
    await waitFor(() => expect(getDrawer()).not.toBeInTheDocument());
    expect(getToggle()).toHaveAttribute('aria-expanded', 'false');
  });

  it('can be focused with Tab and opened with Enter', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });
    const toggle = screen.getByRole('button', { name: TOGGLE_NAME });
    await user.tab();
    expect(toggle).toHaveFocus();
    await user.keyboard('{Enter}');
    expect(getToggle()).toHaveAttribute('aria-expanded', 'true');
    expect(getDrawer()).toBeInTheDocument();
  });

  it('can be opened with Space', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });
    const toggle = screen.getByRole('button', { name: TOGGLE_NAME });
    toggle.focus();
    await user.keyboard(' ');
    expect(getToggle()).toHaveAttribute('aria-expanded', 'true');
    expect(getDrawer()).toBeInTheDocument();
  });
});
