import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

export interface OpenChatOptions {
  /** When true, a focus request is recorded so the Web Chat send box receives focus once ready. */
  focusSendBox?: boolean;
}

export interface ChatContextValue {
  isOpen: boolean;
  open: (options?: OpenChatOptions) => void;
  close: () => void;
  toggle: () => void;
  /** True while a request to focus the Web Chat send box is pending. */
  focusRequested: boolean;
  /** Records a pending focus request without changing the open state. */
  requestFocus: () => void;
  /** Clears a pending focus request once it has been handled. */
  clearFocusRequest: () => void;
}

export const ChatContext = createContext<ChatContextValue | null>(null);

export interface ChatProviderProps {
  children: ReactNode;
  initialOpen?: boolean;
}

export function ChatProvider({ children, initialOpen = false }: ChatProviderProps): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(initialOpen);
  const [focusRequested, setFocusRequested] = useState<boolean>(false);

  const open = useCallback((options?: OpenChatOptions): void => {
    setIsOpen(true);
    if (options?.focusSendBox === true) {
      setFocusRequested(true);
    }
  }, []);

  const close = useCallback((): void => {
    setIsOpen(false);
  }, []);

  const toggle = useCallback((): void => {
    setIsOpen((previous) => !previous);
  }, []);

  const requestFocus = useCallback((): void => {
    setFocusRequested(true);
  }, []);

  const clearFocusRequest = useCallback((): void => {
    setFocusRequested(false);
  }, []);

  const value = useMemo<ChatContextValue>(
    () => ({ isOpen, open, close, toggle, focusRequested, requestFocus, clearFocusRequest }),
    [isOpen, open, close, toggle, focusRequested, requestFocus, clearFocusRequest],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}

export default ChatProvider;
