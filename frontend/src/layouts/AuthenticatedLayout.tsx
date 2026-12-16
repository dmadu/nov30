import { Outlet } from 'react-router-dom';

/**
 * Layout route for authenticated pages. It is nested under AppLayout (the root
 * shell), so it deliberately adds no header or shell markup of its own.
 *
 * It will later host the Copilot chat bubble; no chat UI is implemented yet.
 */
export function AuthenticatedLayout(): JSX.Element {
  return (
    <div className="authenticated-layout" data-testid="authenticated-layout">
      <Outlet />
    </div>
  );
}

export default AuthenticatedLayout;
