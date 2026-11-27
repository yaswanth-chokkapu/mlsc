import { useMemo, useState } from 'react';
import { Layers } from 'lucide-react';
import { projectsData } from '../data/projects';
import { ProjectCategory } from '../types/content';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { EmptyState } from '../components/ui/EmptyState';
import { ProjectCard } from '../components/projects/ProjectCard';

type ProjectFilter = 'All' | ProjectCategory;

const categories: ProjectFilter[] = ['All', 'Web', 'AI/ML', 'Cloud', 'App', 'Data'];

export function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectFilter>('All');

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'All') {
      return projectsData;
    }
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <PageLayout
      title="Projects"
      description="Explore verified student-built software projects from the Microsoft Student Learn Club at VIIT."
    >
      <PageHeader
        eyebrow="04 — Projects"
        title="Projects"
        description="Ideas built. Solutions shipped."
      />

      <section className="py-10 sm:py-14 bg-warm-white">
        <PageContainer className="space-y-8">
          <div className="bg-white border border-[#dce3ec] rounded-card p-2.5 sm:p-3 shadow-subtle flex flex-wrap items-center justify-between gap-3">
            <div role="tablist" aria-label="Filter projects by category" className="flex flex-wrap gap-1.5">
              {categories.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors ${
                      isSelected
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
              {filteredProjects.length}{' '}
              {filteredProjects.length === 1 ? 'project' : 'projects'}
            </p>
          </div>

          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={<Layers className="w-6 h-6" aria-hidden="true" />}
              title="No published student projects yet"
              description="Verified projects built by VIIT MSLC teams for the 2026–27 term will appear here once approved with project summaries and repository links."
              actionLabel="Join a Project Team"
              actionTo="/join"
            />
          )}
        </PageContainer>
      </section>
    </PageLayout>
  );
}
