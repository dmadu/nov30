import PageContainer from '../components/PageContainer';
import PlaceholderContent from '../components/PlaceholderContent';

export default function AboutPage() {
  return (
    <PageContainer title="About Us">
      <div className="grid w-full grid-cols-1 gap-6 md:grid-cols-2">
        <div className="w-full min-w-0">
          <PlaceholderContent />
        </div>
        <div className="w-full min-w-0">
          <PlaceholderContent />
        </div>
      </div>
    </PageContainer>
  );
}
