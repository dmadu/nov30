import { Link as RouterLink } from 'react-router-dom'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'

/**
 * Catch-all page rendered for any unknown path.
 */
function NotFoundPage() {
  return (
    <section className="flex flex-col items-start gap-4 py-8">
      <Typography variant="h4" component="h1">
        Page not found
      </Typography>
      <Typography variant="body1" color="text.secondary">
        The page you are looking for does not exist.
      </Typography>
      <Button variant="contained" component={RouterLink} to="/">
        Back to home
      </Button>
    </section>
  )
}

export default NotFoundPage
