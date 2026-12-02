import Typography from '@mui/material/Typography';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';

export const routes = [
  {
    path: '/',
    element: <MainLayout />,
    errorElement: (
      <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-8" role="alert">
        <Typography component="p" variant="h5">
          Something went wrong.
        </Typography>
        <Typography component="p" variant="body1" className="mt-2">
          Please reload the page or return to the home page.
        </Typography>
      </div>
    ),
    children: [
      { index: true, element: <HomePage /> },
      { path: 'about', element: <AboutPage /> },
      { path: 'contact', element: <ContactPage /> },
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
];

export const router = createBrowserRouter(routes);
