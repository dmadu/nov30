import { afterEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { strings } from '../content/strings';
import { useChat } from '../chat/ChatContext';

interface ChildrenProps {
  children?: ReactNode;
}

vi.mock('../components/RequireAuth', () => {
  function PassThrough({ children }: ChildrenProps): JSX.Element {
    return <>{children}</>;
  }
  return { RequireAuth: PassThrough, default: PassThrough };
});

vi.mock('../auth/UserContext', async (importOriginal) => {
  const actual = await importOriginal<Record<string, unknown>>();
  function PassThrough({ children }: ChildrenProps): JSX.Element {
    return <>{children}</>;
  }
  return { ...actual, UserProvider: PassThrough };
});

import { AuthenticatedLayout } from './AuthenticatedLayout';

function StubDashboard(): JSX.Element {
  const { open } = useChat();
  return (
    <button type="button" onClick={open}>
      page-open-chat
    </button>
  );
}

function StubHome(): JSX.Element {
  return <p>home</p>;
}

function renderAt(path: string): void {
  render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/" element={<StubHome />} />
        <Route element={<AuthenticatedLayout />}>
          <Route path="/dashboard" element={<StubDashboard />} />
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}

describe('AuthenticatedLayout chat bubble', () => {
  afterEach(() => {
    cleanup();
  });

  it('renders exactly one chat toggle on an authenticated route', () => {
    renderAt('/dashboard');
    expect(screen.getAllByRole('button', { name: strings.chat.openButtonLabel })).toHaveLength(1);
  });

  it('lets page components open the chat via useChat', () => {
    renderAt('/dashboard');
    fireEvent.click(screen.getByRole('button', { name: 'page-open-chat' }));
    expect(
      screen.getByRole('button', { name: strings.chat.closeButtonLabel }).getAttribute('aria-expanded'),
    ).toBe('true');
  });

  it('does not render the chat toggle on the public home route', () => {
    renderAt('/');
    expect(screen.queryByRole('button', { name: strings.chat.openButtonLabel })).toBeNull();
    expect(screen.queryByRole('button', { name: strings.chat.closeButtonLabel })).toBeNull();
  });
});
