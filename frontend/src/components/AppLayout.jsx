import { Link as RouterLink, Outlet } from 'react-router-dom'
import AppBar from '@mui/material/AppBar'
import Button from '@mui/material/Button'
import Toolbar from '@mui/material/Toolbar'
import Typography from '@mui/material/Typography'

/**
 * Minimal shared shell: MUI AppBar for interactive chrome, Tailwind for layout.
 */
function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <AppBar position="static">
        <Toolbar className="gap-2">
          <Typography variant="h6" component="span" className="grow">
            Frontend
          </Typography>
          <Button color="inherit" component={RouterLink} to="/">
            Home
          </Button>
          <Button color="inherit" component={RouterLink} to="/this-page-does-not-exist">
            Missing page
          </Button>
        </Toolbar>
      </AppBar>
      <main className="mx-auto w-full max-w-5xl flex-1 p-4">
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
