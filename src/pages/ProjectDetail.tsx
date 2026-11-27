import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ExternalLink, Github, Layers, Users } from 'lucide-react';
import { projectsData } from '../data/projects';
import { PageHeader } from '../components/layout/PageHeader';
import { PageLayout } from '../components/layout/PageLayout';
import { PageContainer } from '../components/layout/PageContainer';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { EmptyState } from '../components/ui/EmptyState';

export function ProjectDetail() {
  const { slug } = useParams<{ slug: string }>();
  const project = projectsData.find((item) => item.slug === slug);

  if (!project) {
    return (
      <PageLayout title="Project Not Found">
        <section className="py-16 bg-warm-white">
          <PageContainer>
            <EmptyState
              icon={<Layers className="w-6 h-6" aria-hidden="true" />}
              title="Project not found"
              description="This project entry could not be found or has not been published yet."
              actionLabel="Back to Projects"
              actionTo="/projects"
            />
          </PageContainer>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout title={project.title} description={project.summary}>
      <PageHeader
        eyebrow={project.category}
        title={project.title}
        description={project.summary}
        action={
          <Button to="/projects" variant="secondary" size="sm">
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>All Projects</span>
          </Button>
        }
      />

      <section className="py-10 sm:py-14 bg-warm-white">
        <PageContainer className="space-y-8">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link to="/projects" className="text-azure hover:underline font-medium">
              Projects
            </Link>{' '}
            <span aria-hidden="true">/</span>{' '}
            <span className="text-ink font-semibold">{project.title}</span>
          </nav>

          {project.image && (
            <div className="bg-white border border-[#dce3ec] rounded-card p-3">
              <img
                src={project.image}
                alt={project.imageAlt ?? project.title}
                className="w-full max-h-[460px] object-contain rounded-lg"
              />
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <Card padding="lg">
                <h2 className="text-xl font-bold text-ink">Overview</h2>
                <p className="mt-2 text-sm sm:text-base text-muted leading-relaxed">
                  {project.description}
                </p>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card padding="lg">
                  <h2 className="text-lg font-bold text-ink">Problem Statement</h2>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {project.problem}
                  </p>
                </Card>

                <Card padding="lg">
                  <h2 className="text-lg font-bold text-ink">Solution</h2>
                  <p className="mt-2 text-sm text-muted leading-relaxed">
                    {project.solution}
                  </p>
                </Card>
              </div>

              {project.features.length > 0 && (
                <Card padding="lg">
                  <h2 className="text-lg font-bold text-ink mb-4">Key Features</h2>
                  <ul className="space-y-2.5">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-ink">
                        <CheckCircle2
                          className="w-4 h-4 text-ms-green shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </div>

            <div className="lg:col-span-4 space-y-6">
              <Card padding="lg" className="space-y-5">
                <div>
                  <h2 className="text-base font-bold text-ink mb-2.5">Technologies Used</h2>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="light-blue">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {project.contributors.length > 0 && (
                  <div className="pt-4 border-t border-[#eef2f6]">
                    <h2 className="text-base font-bold text-ink mb-2.5 flex items-center gap-2">
                      <Users className="w-4 h-4 text-azure" aria-hidden="true" />
                      <span>Contributors</span>
                    </h2>
                    <ul className="space-y-1 text-sm text-muted">
                      {project.contributors.map((contributor) => (
                        <li key={contributor}>{contributor}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {(project.repositoryUrl || project.demoUrl) && (
                  <div className="pt-4 border-t border-[#eef2f6] flex flex-col gap-2.5">
                    {project.repositoryUrl && (
                      <Button href={project.repositoryUrl} variant="azure" size="md">
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>View Repository</span>
                      </Button>
                    )}
                    {project.demoUrl && (
                      <Button href={project.demoUrl} variant="primary" size="md">
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        <span>Live Demo</span>
                      </Button>
                    )}
                  </div>
                )}
              </Card>
            </div>
          </div>
        </PageContainer>
      </section>
    </PageLayout>
  );
}
