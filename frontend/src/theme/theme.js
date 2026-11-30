import { createTheme } from '@mui/material/styles'

/**
 * Base MUI theme. Later stories extend this object.
 *
 * Shared design tokens (source of truth = this file):
 *  - Breakpoints are aligned with Tailwind's defaults (sm 640, md 768, lg 1024, xl 1280)
 *    so `sm:`/`md:` utilities and MUI's theme.breakpoints behave the same.
 *  - Primary/secondary colors are mirrored as `--color-primary` / `--color-secondary`
 *    in src/styles/index.css (@theme block). Keep both in sync when changing them.
 */
const theme = createTheme({
  breakpoints: {
    values: {
      xs: 0,
      sm: 640,
      md: 768,
      lg: 1024,
      xl: 1280,
    },
  },
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#9c27b0',
    },
  },
  shape: {
    borderRadius: 4,
  },
})

export default theme
