import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { strings } from '../content/strings';
import { ChatBubble } from './ChatBubble';
import { ChatProvider } from './ChatContext';

type Listener = (status: number) => void;

function createFakeDirectLine() {
  const listeners = new Set<Listener>();
  return {
    connectionStatus$: {
      subscribe(next: Listener) {
        listeners.add(next);
        return { unsubscribe: () => listeners.delete(next) };
      },
    },
    end: vi.fn(),
    emit(status: number) {
      listeners.forEach((l) => l(status));
    },
  };
}

const mocks = vi.hoisted(() => ({
  fetchCopilotToken: vi.fn(),
  createDirectLine: vi.fn(),
  webChatProps: [] as Array<Record<string, unknown>>,
}));

vi.mock('../api/client', () => ({ fetchCopilotToken: mocks.fetchCopilotToken }));

vi.mock('../auth/useCurrentUser', () => {
  const useCurrentUser = () => ({ oid: 'user-oid', name: 'Test User', email: 't@uts.edu.au', roles: [] });
  return { useCurrentUser, default: useCurrentUser };
});

vi.mock('botframework-webchat', () => {
  const ReactWebChat = (props: Record<string, unknown>) => {
    mocks.webChatProps.push(props);
    return <div data-testid="webchat" />;
  };
  return { createDirectLine: mocks.createDirectLine, ReactWebChat, default: ReactWebChat };
});

const toggle = () => fireEvent.click(screen.getByTestId('chat-toggle'));

function renderBubble() {
  return render(
    <ChatProvider>
      <ChatBubble />
    </ChatProvider>,
  );
}

describe('CopilotChat', () => {
  let fake: ReturnType<typeof createFakeDirectLine>;

  beforeEach(() => {
    fake = createFakeDirectLine();
    mocks.fetchCopilotToken.mockReset();
    mocks.createDirectLine.mockReset();
    mocks.webChatProps.length = 0;
    mocks.fetchCopilotToken.mockResolvedValue({ token: 'dl-token', expiresIn: 3600 });
    mocks.createDirectLine.mockReturnValue(fake);
  });

  af