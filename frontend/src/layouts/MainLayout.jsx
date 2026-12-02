import { Outlet } from 'react-router-dom';

export default function MainLayout() {
  return (
    <main id="main-content">
      <Outlet />
    </main>
  );
}
