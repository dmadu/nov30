import { describe, it, expect } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test/renderWithProviders.jsx';
import { siteName } from '../config/env.js';

const EXPECTED = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Contact Us', path: '/contact' },
];

function getMainNav() {
  return screen.getByRole('navigation', { name: 'Main' });
}

function getNavLinks() {
  return within(getMainNav()).getAllByRole('link');
}

function expectOnlyActive(label) {
  getNavLinks().forEach((link) => {
    if (link.textContent === label) {
      expect(link).toHaveAttribute('aria-current', 'page');
    } else {
      expect(link).not.toHaveAttribute('aria-current');
    }
  });
}

describe('NavBar', () => {
  it('renders the banner, the Main navigation and the site name brand', async () => {
    renderWithProviders({ initialEntries: ['/'] });

    const banner = await screen.findByRole('banner');
    expect(banner).toBeInTheDocument();
    expect(getMainNav()).toBeInTheDocument();
    expect(within(banner).getByText(siteName)).toBeInTheDocument();
  });

  it('shows exactly three links in order with the correct hrefs', async () => {
    renderWithProviders({ initialEntries: ['/'] });
    await screen.findByRole('banner');

    const links = getNavLinks();
    expect(links).toHaveLength(3);
    links.forEach((link, index) => {
      expect(link).toHaveTextContent(EXPECTED[index].label);
      expect(link).toHaveAttribute('href', EXPECTED[index].path);
    });
  });

  it.each(EXPECTED)('marks only $label as active at $path', async ({ label, path }) => {
    renderWithProviders({ initialEntries: [path] });
    await screen.findByRole('banner');

    expectOnlyActive(label);
  });

  it.each(EXPECTED)('renders the header above main and no footer at $path', async ({ path }) => {
    renderWithProviders({ initialEntries: [path] });

    const banner = await screen.findByRole('banner');
    const main = screen.getByRole('main');
    expect(main).toHaveAttribute('id', 'main-content');
    expect(
      banner.compareDocumentPosition(main) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(main).not.toContainElement(banner);
    expect(screen.queryByRole('contentinfo')).not.toBeInTheDocument();
  });

  it('navigates client-side and updates the active item', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });

    const banner = await screen.findByRole('banner');
    expectOnlyActive('Home');

    await user.click(within(getMainNav()).getByRole('link', { name: 'About Us' }));
    expect(await screen.findByRole('heading', { level: 1, name: /about/i })).toBeInTheDocument();
    expectOnlyActive('About Us');
    expect(screen.getByRole('banner')).toBe(banner);

    await user.click(within(getMainNav()).getByRole('link', { name: 'Contact Us' }));
    expect(
      await screen.findByRole('heading', { level: 1, name: /contact/i }),
    ).toBeInTheDocument();
    expectOnlyActive('Contact Us');
    expect(screen.getByRole('banner')).toBe(banner);
  });
});
