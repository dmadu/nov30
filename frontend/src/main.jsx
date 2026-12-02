import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles';
import { Button, CssBaseline, Typography } from '@mui/material';
import { theme } from './theme/theme.js';
import './styles/index.css';

function PlaceholderRoot() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center gap-4 p-4 md:gap-6 md:p-8">
      <Typography variant="h1" component="h1" sx={{ color: 'text.primary' }}>
        Organization Name
      </Typography>
      <Typography variant="body1" sx={{ color: 'text.secondary' }}>
        Placeholder content - pending client input
      </Typography>
      <div className="flex flex-col items-center gap-2 md:flex-row md:gap-4">
        <Button variant="contained" color="primary">
          Get started
        </Button>
        <Button variant="outlined" color="secondary">
          Learn more
        </Button>
      </div>
    </main>
  );
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <PlaceholderRoot />
      </ThemeProvider>
    </StyledEngineProvider>
  </StrictMode>,
);
