import { describe, it, expect, beforeEach } from 'vitest';
import { screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { renderWithProviders } from '../test/renderWithProviders';
import { mockMatchMedia } from '../test/mockMatchMedia';

describe('AboutPage', () => {
  beforeEach(() => {
    mockMatchMedia(true);
  });

  it('renders exactly one h1 "About Us" at /about', () => {
    renderWithProviders({ initialEntries: ['/about'] });

    const headings = screen.getAllByRole('heading', { level: 1 });
    expect(headings).toHaveLength(1);
    expect(headings[0]).toHaveTextContent('About Us');
  });

  it('shows the NavBar with the About Us link at /about', () => {
    renderWithProviders({ initialEntries: ['/about'] });

    const nav = screen.getByRole('navigation', { name: 'Main' });
    expect(within(nav).getByRole('link', { name: 'About Us' })).toBeInTheDocument();
  });

  it('shows the placeholder content block at /about', () => {
    renderWithProviders({ initialEntries: ['/about'] });

    expect(screen.getAllByText(/pending client input/i).length).toBeGreaterThan(0);
  });

  it('navigates from / to About Us via the menu', async () => {
    const user = userEvent.setup();
    renderWithProviders({ initialEntries: ['/'] });

    expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeInTheDocument();

    const nav = screen.getByRole('navigation', { name: 'Main' });
    await user.click(within(nav).getByRole('link', { name: 'About Us' }));

    expect(
      await screen.findByRole('heading', { level: 1, name: 'About Us' }),
    ).toBeInTheDocument();
  });
});
