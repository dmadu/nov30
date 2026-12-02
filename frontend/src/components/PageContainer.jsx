import Typography from '@mui/material/Typography';
import { siteName } from '../config/env';

export default function PageContainer({ title, children }) {
  return (
    <div className="mx-auto w-full min-w-0 max-w-5xl break-words px-4 py-8 md:px-8">
      <title>{`${title} | ${siteName}`}</title>
      <Typography variant="h1" component="h1" gutterBottom>
        {title}
      </Typography>
      {children}
    </div>
  );
}
