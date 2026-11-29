import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink } from 'lucide-react';
import { resourcesData } from '../data/resources';
import { ResourceCategory } from '../types/content';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { Badge, BadgeVariant } from '../components/ui/Badge';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

type CategoryFilter = 'All' | ResourceCategory;

const categories: CategoryFilter[] = [
  'All',
  'Web',
  'Azure / Cloud',
  'AI / ML',
  'Git / GitHub',
  'App Development',
];

const levelVariant: Record<string, BadgeVariant> = {
  Beginner: 'green',
  Intermediate: 'light-blue',
  Advanced: 'red',
};

export function Resources() {
  const [selected, setSelected] = useState<CategoryFilter>('All');

  const filteredResources = useMemo(() => {
    if (selected === 'All') return resourcesData;
    return resourcesData.filter((item) => item.category === selected);
  }, [selected]);

  return (
    <PageLayout
      title="Resources"
      description="Curated Microsoft Learn paths, developer documentation, and learning guides across Web, Cloud, AI/ML, Git, and App Development."
    >
      <PageHeader
        eyebrow="Learning Library"
        title="Curated Developer Resources"
        description="Verified Microsoft Learn modules, official documentation, and structured learning paths for self-paced growth."
        showLogo
      />

      <section className="py-10 sm:py-14 bg-warm-white">
        <PageContainer className="space-y-8">
          <div className="bg-white border border-[#dce3ec] rounded-card p-2.5 sm:p-3 shadow-subtle flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Filter resources by category" className="flex flex-wrap gap-1.5">
              {categories.map((category) => {
                const active = selected === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelected(category)}
                    className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-navy text-white'
                        : 'text-ink hover:bg-light-blue/60'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
            <p className="text-xs sm:text-sm text-muted font-medium px-2">
              {filteredResources.length}{' '}
              {filteredResources.length === 1 ? 'resource' : 'resources'}
            </p>
          </div>

          {filteredResources.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredResources.map((resource) => (
                <Card key={resource.id} hoverable className="flex flex-col h-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <Badge variant="light-blue">{resource.category}</Badge>
                    <Badge variant={levelVariant[resource.level] ?? 'neutral'}>
                      {resource.level}
                    </Badge>
                  </div>

                  <h2 className="text-lg font-bold text-ink leading-snug">
                    {resource.title}
                  </h2>
                  <p className="mt-1 text-xs font-semibold text-azure">{resource.provider}</p>
                  <p className="mt-2.5 text-sm text-muted leading-relaxed flex-1">
                    {resource.summary}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#eef2f6]">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-azure hover:text-navy transition-colors"
                    >
                      <span>Open Resource</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<BookOpen className="w-6 h-6" aria-hidden="true" />}
              title="No resources in this category yet"
              description="Select another learning track above to browse verified Microsoft Learn and developer documentation."
            />
          )}
        </PageContainer>
      </section>
    </PageLayout>
  );
}
