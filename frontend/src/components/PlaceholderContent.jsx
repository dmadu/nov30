import { useId } from 'react';
import Typography from '@mui/material/Typography';

export default function PlaceholderContent() {
  const labelId = useId();

  return (
    <section aria-labelledby={labelId} className="mt-6 space-y-3 py-4">
      <div>
        <Typography id={labelId} variant="h5" component="h2">
          Placeholder content - pending client input
        </Typography>
      </div>
      <div>
        <Typography variant="body1" component="p" color="text.secondary">
          This section will be replaced with final content once it has been provided by the
          client. The layout and styling shown here are temporary.
        </Typography>
      </div>
    </section>
  );
}
