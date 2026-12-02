import Typography from '@mui/material/Typography';
import { siteName } from '../config/env.js';

export default function PageContainer({ title, children }) {
  const documentTitle = `${title} | ${siteName}`;

  return (
    <>
      <title>{documentTitle}</title>
      <div className="mx-auto w-full max-w-5xl px-4 py-8 md:px-8">
        <Typography variant="h1" component="h1">
          {title}
        </Typography>
        {children}
      </div>
    </>
  );
}
