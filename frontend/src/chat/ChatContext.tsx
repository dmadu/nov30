import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { fetchCopilotToken } from '../api/client';
import { loadWebChat, type DirectLineInstance } from './webChat';

export type ConnectionState = 'idle' | 'connecting' | 'online' | 'error';
export type ChatErrorKind = 'token' | 'connection';

export interface ChatContextValue {
  isOpen: boolean;
  open: () => void;
  close: () => void;
  toggle: () => void;
  setOpen: (open: boolean) => void;
  directLine: DirectLineInstance | null;
  connectionState: ConnectionState;
  errorKind: ChatErrorKind | null;
  connect: () => Promise<void>;
  retry: () => Promise<void>;
  reportConnectionError: (instance: DirectLineInstance) => void;
}

const ChatContext = createContext<ChatContextValue | null>(null);

interface ChatProviderProps {
  children: ReactNode;
  initialOpen?: boolean;
}

export function ChatProvider({ children, initialOpen = false }: ChatProviderProps): JSX.Element {
  const [isOpen, setIsOpen] = useState<boolean>(initialOpen);
  const [directLine, setDirectLine] = useState<DirectLineInstance | null>(null);
  const [connectionState, setConnectionState] = useState<ConnectionState>('idle');
  const [errorKind, setErrorKind] = useState<ChatErrorKind | null>(null);
  const directLineRef = useRef<DirectLineInstance | null>(null);
  const inFlightRef = useRef<Promise<void> | null>(null);

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const toggle = useCallback(() => setIsOpen((prev) => !prev), []);
  const setOpen = useCallback((value: boolean) => setIsOpen(value), []);

  const connect = useCallback((): Promise<void> => {
    if (directLineRef.current) return Promise.resolve();
    if (inFlightRef.current) return inFlightRef.current;

    setConnectionState('connecting');
    setErrorKind(null);

    const pending = (async () => {
      try {
        const [tokenResponse, webChat] = await Promise.all([fetchCopilotToken(), loadWebChat()]);
        const instance = webChat.createDirectLine({ token: tokenResponse.token });
        directLineRef.current = instance;
        setDirectLine(instance);
        setConnectionState('online');
      } catch {
        directLineRef.current = null;
        setDirectLine(null);
        setErrorKind('token');
        setConnectionState('error');
      } finally {
        inFlightRef.current = null;
      }
    })();

    inFlightRef.current = pending;
    return pending;
  }, []);

  const retry = useCallback((): Promise<void> => {
    const old = directLineRef.current;
    directLineRef.current = null;
    setDirectLine(null);
    if (old) {
      try {
        old.end();
      } catch {
        // Old connection may already be closed.
      }
    }
    return connect();
  }, [connect]);

  const reportConnectionError = useCallback((instance: DirectLineInstance) => {
    if (instance !== directLineRef.current) return;
    setErrorKind('connection');
    setConnectionState('error');
  }, []);

  const value = useMemo<ChatContextValue>(
    () => ({
      isOpen,
      open,
      close,
      toggle,
      setOpen,
      directLine,
      connectionState,
      errorKind,
      connect,
      retry,
      reportConnectionError,
    }),
    [isOpen, open, close, toggle, setOpen, directLine, connectionState, errorKind, connect, retry, reportConnectionError],
  );

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}

export function useChat(): ChatContextValue {
  const ctx = useContext(ChatContext);
  if (!ctx) throw new Error('useChat must be used within a ChatProvider');
  return ctx;
}

export default ChatContext;
