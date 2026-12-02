import Typography from '@mui/material/Typography';
import PageContainer from '../components/PageContainer';
import PlaceholderContent from '../components/PlaceholderContent';

export default function HomePage() {
  return (
    <PageContainer title="Home">
      <div className="flex w-full flex-col gap-6">
        <Typography variant="body1" component="p">
          Welcome to our website. This introductory text is placeholder wording and will be
          replaced once the final Home page content has been provided.
        </Typography>
        <PlaceholderContent />
      </div>
    </PageContainer>
  );
}
