import { createBrowserRouter, Navigate } from 'react-router-dom';
import Typography from '@mui/material/Typography';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

function RouteErrorFallback() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-8" role="alert">
      <Typography variant="h5" component="p">
        Something went wrong. Please reload the page or return to the home page.
      </Typography>
    </div>
  );
}

export const routes = [
  {
    path: '/',
    element: <MainLayout />,
    errorElement: <RouteErrorFallback />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
];

export const router = createBrowserRouter(routes);

export default router;
