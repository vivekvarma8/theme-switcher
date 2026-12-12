import { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Clock,
  RotateCcw,
} from 'lucide-react';
import type { TaskStatus, WorkspaceItem } from '../../types/dashboard';

export interface TaskListProps {
  title: string;
  subtitle?: string;
  items: WorkspaceItem[];
  onViewAll?: () => void;
  viewAllLabel?: string;
  activeFilterLabel?: string | null;
  onResetFilter?: () => void;
  expandable?: boolean;
}

const STATUS_META: Record<
  TaskStatus,
  { label: string; badgeClass: string; icon: typeof CheckCircle2 }
> = {
  completed: {
    label: 'Completed',
    badgeClass: 'badge--completed',
    icon: CheckCircle2,
  },
  in_progress: {
    label: 'In Progress',
    badgeClass: 'badge--in_progress',
    icon: Clock,
  },
  pending: {
    label: 'Pending',
    badgeClass: 'badge--pending',
    icon: CircleAlert,
  },
};

export function TaskList({
  title,
  subtitle,
  items,
  onViewAll,
  viewAllLabel = 'View all',
  activeFilterLabel,
  onResetFilter,
  expandable = true,
}: TaskListProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="card" aria-labelledby="workspace-items-heading">
      <div className="section-card-header">
        <div>
          <h2 id="workspace-items-heading" className="section-card-title">
            {title}
          </h2>
          {subtitle && <p className="section-card-subtitle">{subtitle}</p>}
        </div>

        <div className="section-card-actions">
          {activeFilterLabel && onResetFilter && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onResetFilter}
            >
              <RotateCcw size={13} strokeWidth={2} aria-hidden="true" />
              <span>{activeFilterLabel}: Clear</span>
            </button>
          )}
          {onViewAll && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={onViewAll}
            >
              {viewAllLabel}
            </button>
          )}
        </div>
      </div>

      <div className="item-list">
        {items.map((item) => {
          const meta = STATUS_META[item.status];
          const StatusIcon = meta.icon;
          const showProgress = item.status === 'in_progress';
          const isExpanded = expandable && expandedId === item.id;
          const hasDetails = Boolean(item.summary);

          return (
            <article
              key={item.id}
              className={`task-row ${isExpanded ? 'is-expanded' : ''}`.trim()}
            >
              {expandable && hasDetails ? (
                <button
                  type="button"
                  className="task-row__trigger"
                  onClick={() => toggleExpand(item.id)}
                  aria-expanded={isExpanded}
                >
                  <div className="task-row__head">
                    <div className="task-row__copy">
                      <h3 className="task-row__title">{item.title}</h3>
                      <span className="task-row__category">{item.category}</span>
                    </div>

                    <div className="task-row__status">
                      {showProgress && (
                        <span className="task-row__pct">{item.progress}%</span>
                      )}
                      <span className={`badge ${meta.badgeClass}`}>
                        <StatusIcon
                          size={13}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span>{meta.label}</span>
                      </span>
                      <ChevronDown
                        size={16}
                        strokeWidth={2}
                        className={`task-row__chevron ${
                          isExpanded ? 'is-rotated' : ''
                        }`.trim()}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>
              ) : (
                <div className="task-row__head">
                  <div className="task-row__copy">
                    <h3 className="task-row__title">{item.title}</h3>
                    <span className="task-row__category">{item.category}</span>
                  </div>

                  <div className="task-row__status">
                    {showProgress && (
                      <span className="task-row__pct">{item.progress}%</span>
                    )}
                    <span className={`badge ${meta.badgeClass}`}>
                      <StatusIcon
                        size={13}
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                      <span>{meta.label}</span>
                    </span>
                  </div>
                </div>
              )}

              {showProgress && (
                <div
                  className="progress-bar"
                  role="progressbar"
                  aria-valuenow={item.progress}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${item.title} progress: ${item.progress}%`}
                >
                  <div
                    className="progress-bar__fill"
                    style={{ width: `${item.progress}%` }}
                  />
                </div>
              )}

              {isExpanded && item.summary && (
                <div className="task-row__details">
                  <p className="task-row__summary">{item.summary}</p>
                  <span className="task-row__detail-meta">
                    ID: {item.id} · Progress: {item.progress}%
                  </span>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
