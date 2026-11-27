import { ArrowRight, ExternalLink, Github, Layers } from 'lucide-react';
import { ProjectItem } from '../../types/content';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Card } from '../ui/Card';

interface ProjectCardProps {
  project: ProjectItem;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card hoverable className="flex flex-col h-full">
      {project.image ? (
        <div className="mb-4 rounded-lg overflow-hidden border border-[#dce3ec] bg-warm-white">
          <img
            src={project.image}
            alt={project.imageAlt ?? project.title}
            className="w-full h-44 object-cover"
            loading="lazy"
          />
        </div>
      ) : (
        <div className="mb-4 h-36 rounded-lg border border-[#dce3ec] bg-light-blue/40 flex items-center justify-center text-navy">
          <Layers className="w-8 h-8" aria-hidden="true" />
        </div>
      )}

      <div className="mb-2">
        <Badge variant="light-blue">{project.category}</Badge>
      </div>

      <h3 className="text-lg font-bold text-ink">{project.title}</h3>
      <p className="mt-2 text-sm text-muted leading-relaxed flex-1">{project.summary}</p>

      {project.technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 4).map((tech) => (
            <Badge key={tech} variant="neutral">
              {tech}
            </Badge>
          ))}
        </div>
      )}

      <div className="mt-5 pt-4 border-t border-[#eef2f6] flex flex-wrap items-center justify-between gap-2">
        <Button to={`/projects/${project.slug}`} variant="ghost" size="sm" className="px-0">
          <span>View Project</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Button>

        <div className="flex items-center gap-2">
          {project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="p-2 rounded-btn border border-[#dce3ec] text-ink hover:bg-light-blue/60"
            >
              <Github className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
          {project.demoUrl && (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} live demo`}
              className="p-2 rounded-btn border border-[#dce3ec] text-ink hover:bg-light-blue/60"
            >
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </Card>
  );
}
