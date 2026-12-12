import { FolderKanban } from 'lucide-react';
import type { WorkspaceItem } from '../../types/dashboard';

export interface ProjectCardProps {
  title: string;
  subtitle?: string;
  items: WorkspaceItem[];
  onExplore?: () => void;
}

export function ProjectCard({
  title,
  subtitle,
  items,
  onExplore,
}: ProjectCardProps) {
  return (
    <section className="card" aria-labelledby="recent-projects-heading">
      <div className="section-card-header">
        <div>
          <h2 id="recent-projects-heading" className="section-card-title">
            {title}
          </h2>
          {subtitle && <p className="section-card-subtitle">{subtitle}</p>}
        </div>
        {onExplore && (
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onExplore}
          >
            View all
          </button>
        )}
      </div>

      <div className="projects-stack">
        {items.map((project) => (
          <article key={project.id} className="project-mini-card">
            <div className="project-mini-card__row">
              <span className="project-mini-card__title">
                <FolderKanban
                  size={16}
                  strokeWidth={2}
                  style={{ color: 'var(--color-primary)', flexShrink: 0 }}
                  aria-hidden="true"
                />
                <span>{project.title}</span>
              </span>
              <span className="task-row__pct">{project.progress}%</span>
            </div>

            <div
              className="progress-bar"
              role="progressbar"
              aria-valuenow={project.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${project.title} completion: ${project.progress}%`}
            >
              <div
                className={`progress-bar__fill ${
                  project.status === 'completed'
                    ? 'progress-bar__fill--success'
                    : ''
                }`.trim()}
                style={{ width: `${project.progress}%` }}
              />
            </div>

            <span className="task-row__category">{project.category}</span>
          </article>
        ))}
      </div>
    </section>
  );
}
