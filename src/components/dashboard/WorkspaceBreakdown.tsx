import type { WorkspaceItem } from '../../types/dashboard';
import { calculateDatasetSummary } from '../../utils/validation';

export interface WorkspaceBreakdownProps {
  items: WorkspaceItem[];
}

export function WorkspaceBreakdown({ items }: WorkspaceBreakdownProps) {
  const summary = calculateDatasetSummary(items);
  const total = Math.max(1, summary.total);

  const columns = [
    {
      label: 'Completed',
      count: summary.completed,
      percent: Math.round((summary.completed / total) * 100),
      barClass: 'activity-fill--success',
    },
    {
      label: 'In Progress',
      count: summary.inProgress,
      percent: Math.round((summary.inProgress / total) * 100),
      barClass: '',
    },
    {
      label: 'Pending',
      count: summary.pending,
      percent: Math.round((summary.pending / total) * 100),
      barClass: 'activity-fill--warning',
    },
  ];

  const averageProgress =
    items.length === 0
      ? 0
      : Math.round(
          items.reduce((sum, item) => sum + item.progress, 0) / items.length,
        );

  return (
    <section className="card" aria-labelledby="workspace-overview-heading">
      <div className="section-card-header">
        <div>
          <h2 id="workspace-overview-heading" className="section-card-title">
            Sprint Overview
          </h2>
          <p className="section-card-subtitle">
            Derived directly from the active task list
          </p>
        </div>
        <span className="summary-pct">{summary.completionRate}% done</span>
      </div>

      <div
        className="breakdown-chart"
        role="img"
        aria-label={`Sprint status breakdown: ${summary.completed} completed, ${summary.inProgress} in progress, ${summary.pending} pending`}
      >
        {columns.map((col) => (
          <div key={col.label} className="breakdown-col">
            <span className="breakdown-count">{col.count}</span>
            <div className="activity-track">
              <div
                className={`activity-fill ${col.barClass}`.trim()}
                style={{
                  height: col.count === 0 ? '0%' : `${Math.max(14, col.percent)}%`,
                }}
              />
            </div>
            <span className="activity-day">{col.label}</span>
          </div>
        ))}
      </div>

      <div className="activity-summary-row">
        <span>Average task progress</span>
        <strong>{averageProgress}%</strong>
      </div>
    </section>
  );
}
