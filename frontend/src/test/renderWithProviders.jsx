import { render } from '@testing-library/react';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import * as themeModule from '../theme/theme.js';
import { routes as appRoutes } from '../router.jsx';

const theme = themeModule.default ?? themeModule.theme;

export function renderWithProviders({ initialEntries = ['/'], routes = appRoutes } = {}) {
  const router = createMemoryRouter(routes, { initialEntries });

  const result = render(
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </StyledEngineProvider>,
  );

  return { ...result, router };
}

export default renderWithProviders;
