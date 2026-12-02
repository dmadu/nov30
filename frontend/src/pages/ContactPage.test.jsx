// NOTE: The helper signatures below were assumed without access to the repository. Verify before running `npm test`:
// - mockMatchMedia: assumed named export taking a width in px (desktop = 1440). If it takes a boolean, use mockMatchMedia(true).
// - renderWithProviders: assumed named export taking { initialEntries: [...] }. If it takes a path, use renderWithProviders('/contact') / renderWithProviders('/').
// - PlaceholderContent (in ContactPage.jsx): text passed as children. If AboutPage.jsx passes it via a prop, use that prop instead.
import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { siteName } from '../config/env';
import { mockMatchMedia } from '../test/mockMatchMedia';
import { renderWithProviders } from '../test/renderWithProviders';

describe('ContactPage', () => {
  beforeEach(() => {
    mockMatchMedia(1440);
  });

  it('renders exactly one h1 named Contact Us when opened directly at /contact', () => {
    renderWithProviders({ initialEntries: ['/contact'] });

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('heading', { level: 1, name: 'Contact Us' })).toBeInTheDocument();
  });

  it('shows the NavBar with its menu items at /contact', () => {
    renderWithProviders({ initialEntries: ['/contact'] });

    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'Home' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'About Us' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Contact Us' })).toBeInTheDocument();
  });

  it('renders the placeholder section noting pending client input', () => {
    renderWithProviders({ initialEntries: ['/contact'] });

    expect(screen.getByText(/contact details or a contact form/i)).toBeInTheDocument();
  });

  it('sets the document title', async () => {
    renderWithProviders({ initialEntries: ['/contact'] });

    await waitFor(() => expect(document.title).toBe(`Contact Us | ${siteName}`));
  });

  it('opens the Contact Us page from the navigation menu', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });

    const nav = screen.getByRole('navigation', { name: 'Main' });
    await user.click(within(nav).getByRole('link', { name: 'Contact Us' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Contact Us' }),
    ).toBeInTheDocument();
  });
});
