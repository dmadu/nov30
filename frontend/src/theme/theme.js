import { createTheme, responsiveFontSizes } from '@mui/material/styles';

// Shared breakpoint scale; must match tailwind.config.js screens.
const baseTheme = createTheme({
  breakpoints: {
    values: { xs: 0, sm: 600, md: 768, lg: 1200, xl: 1536 },
  },
  palette: {
    mode: 'light',
    primary: { main: '#37474f' },
    secondary: { main: '#607d8b' },
    background: { default: '#fafafa', paper: '#ffffff' },
  },
  typography: {
    fontFamily: ['Roboto', 'Helvetica', 'Arial', 'sans-serif'].join(','),
    h1: { fontSize: '2.75rem', fontWeight: 500, lineHeight: 1.2 },
    body1: { fontSize: '1rem', lineHeight: 1.6 },
  },
});

// Scale headings down on small screens centrally instead of per page.
const theme = responsiveFontSizes(baseTheme, {
  breakpoints: ['sm', 'md', 'lg'],
  factor: 2.5,
});

export default theme;
