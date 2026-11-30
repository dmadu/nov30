import { createBrowserRouter } from 'react-router-dom'

import AppLayout from '../components/AppLayout.jsx'
import HomePage from '../pages/HomePage.jsx'
import NotFoundPage from '../pages/NotFoundPage.jsx'

/**
 * Central route configuration.
 * Later stories add routes as children of the layout route.
 */
const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])

export default router
