import Button from '@mui/material/Button'
import Paper from '@mui/material/Paper'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'

/**
 * Placeholder home page. It intentionally demonstrates Tailwind/MUI coexistence:
 *  - Tailwind utilities on plain elements (flex, gap-4, p-4, mt-4)
 *  - MUI components with their default themed look
 *  - Tailwind utilities applied to MUI components via className
 */
function HomePage() {
  return (
    <section className="flex flex-col gap-4">
      <Typography variant="h4" component="h1">
        Welcome
      </Typography>
      <Typography variant="body1" color="text.secondary">
        This is a placeholder home page for the frontend foundation.
      </Typography>

      {/* Tailwind on plain elements */}
      <div className="flex flex-wrap gap-4 rounded-md border border-dashed border-primary p-4">
        <span className="rounded bg-primary px-2 py-1 text-white">Tailwind box</span>
        <span className="rounded bg-gray-200 px-2 py-1">Plain element</span>
      </div>

      {/* MUI components with Tailwind layout utilities */}
      <Paper className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center">
        <TextField label="Example input" size="small" />
        <Button variant="contained">MUI button</Button>
        <Button variant="outlined">Outlined</Button>
      </Paper>

      {/* Tailwind utility classes overriding MUI styles via className */}
      <div>
        <Button variant="contained" color="secondary" className="mt-4 normal-case">
          mt-4 + normal-case via className
        </Button>
      </div>
    </section>
  )
}

export default HomePage
