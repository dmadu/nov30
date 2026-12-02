import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import * as renderHelpers from '../test/renderWithProviders';
import * as matchMediaHelpers from '../test/mockMatchMedia';
import { siteName } from '../config/env';

const renderWithProviders = renderHelpers.renderWithProviders ?? renderHelpers.default;
const mockMatchMedia = matchMediaHelpers.mockMatchMedia ?? matchMediaHelpers.default;

const PLACEHOLDER_LABEL = 'Placeholder content - pending client input';

describe('HomePage', () => {
  let fetchSpy;
  let consoleErrorSpy;

  beforeEach(() => {
    // Desktop viewport (1440px) so the inline 'Main' navigation landmark is rendered.
    mockMatchMedia(1440);
    fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
  });

  afterEach(() => {
    consoleErrorSpy.mockRestore();
    vi.unstubAllGlobals();
  });

  it('renders the Home page at / inside the shared layout', async () => {
    const result = renderWithProviders({ initialEntries: ['/'] });

    expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByText(PLACEHOLDER_LABEL)).toBeInTheDocument();

    await waitFor(() => expect(document.title).toBe(`Home | ${siteName}`));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });

  it('does not redirect or prompt for login without a session', () => {
    const result = renderWithProviders({ initialEntries: ['/'] });

    const router = result?.router;
    if (router) {
      expect(router.state.location.pathname).toBe('/');
    }

    expect(screen.getByRole('heading', { level: 1, name: 'Home' })).toBeInTheDocument();
    expect(screen.queryByText(/log ?in|sign ?in/i)).not.toBeInTheDocument();
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(consoleErrorSpy).not.toHaveBeenCalled();
  });
});
