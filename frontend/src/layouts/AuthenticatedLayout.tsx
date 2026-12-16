import { Outlet } from 'react-router-dom';
import { RequireAuth } from '../components/RequireAuth';
import { UserProvider } from '../auth/UserContext';
import { ChatProvider } from '../chat/ChatContext';
import { ChatBubble } from '../chat/ChatBubble';

/**
 * Layout for every authenticated route. Guards access with RequireAuth, provides the
 * current user context, and mounts the shared Copilot chat state and bubble once.
 */
export function AuthenticatedLayout(): JSX.Element {
  return (
    <RequireAuth>
      <UserProvider>
        <ChatProvider>
          <Outlet />
          <ChatBubble />
        </ChatProvider>
      </UserProvider>
    </RequireAuth>
  );
}

export default AuthenticatedLayout;
