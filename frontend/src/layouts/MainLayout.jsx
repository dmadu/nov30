import { Outlet } from 'react-router-dom';
import NavBar from '../components/NavBar.jsx';

export default function MainLayout() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <Outlet />
      </main>
    </>
  );
}
