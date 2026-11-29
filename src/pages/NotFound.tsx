import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { EmptyState } from '../components/ui/EmptyState';

export function NotFound() {
  return (
    <PageLayout title="Page Not Found">
      <section className="py-16 bg-warm-white">
        <PageContainer>
          <EmptyState
            title="Page not found"
            description="The page you requested does not exist on the Microsoft Learn Student Community website."
            actionLabel="Return to Home"
            actionTo="/"
          />
        </PageContainer>
      </section>
    </PageLayout>
  );
}
