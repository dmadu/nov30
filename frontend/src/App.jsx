import { RouterProvider } from 'react-router-dom'
import CssBaseline from '@mui/material/CssBaseline'
import GlobalStyles from '@mui/material/GlobalStyles'
import { StyledEngineProvider, ThemeProvider } from '@mui/material/styles'

import theme from './theme/theme.js'
import router from './router/router.jsx'

// Declared once more from the JS side so the layer order is guaranteed even if
// Emotion's <style> tags end up before the Tailwind stylesheet in <head>.
// It is identical to the declaration at the top of src/styles/index.css.
const CSS_LAYER_ORDER = '@layer theme, base, mui, components, utilities;'

/**
 * Root component: the single place where all application-wide providers are
 * composed, in this order:
 *   1. StyledEngineProvider (enableCssLayer) -> MUI/Emotion styles go into `@layer mui`
 *   2. ThemeProvider + CssBaseline           -> base MUI theme and base reset
 *   3. RouterProvider                        -> client-side routing
 */
function App() {
  return (
    <StyledEngineProvider enableCssLayer>
      <GlobalStyles styles={CSS_LAYER_ORDER} />
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <RouterProvider router={router} />
      </ThemeProvider>
    </StyledEngineProvider>
  )
}

export default App
