import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

/**
 * Shared open-state for the Copilot chat bubble.
 * Any component rendered inside ChatProvider can read and change the state via useChat().
 */
export interface ChatContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);
ChatContext.displayName = 'ChatContext';

export interface ChatProviderProps {
  children: ReactNode;
}

export function ChatProvider({ children }: ChatProviderProps): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  const open = useCallback((): void => {
    setIsOpen(true);
  }, []);

  const close = useCallback((): void => {
    setIsOpen(false);
  }, []);

  const toggle = useCallback((): void => {
    setIsOpen((previous) => !previous);
  }, []);

  const value = useMemo<ChatContextValue>(
    () => ({ isOpen, open, close, toggle }),
    [isOpen, open, close, toggle],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

/**
 * Returns the shared chat open state and its controls.
 * Throws a developer error when used outside ChatProvider.
 */
// eslint-disable-next-line react-refresh/only-export-components
export function useChat(): ChatContextValue {
  const context = useContext(ChatContext);
  if (context === null) {
    throw new Error('useChat must be used within a ChatProvider. Wrap the component tree in <ChatProvider>.');
  }
  return context;
}
