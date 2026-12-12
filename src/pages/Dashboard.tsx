import { useState } from 'react';
import { CheckCircle2, CircleAlert, Clock, ListTodo } from 'lucide-react';
import { ProjectCard } from '../components/dashboard/ProjectCard';
import { StatsCard } from '../components/dashboard/StatsCard';
import { TaskList } from '../components/dashboard/TaskList';
import { WorkspaceBreakdown } from '../components/dashboard/WorkspaceBreakdown';
import type { NavPageId } from '../components/layout/Sidebar';
import { EmptyState } from '../components/states/EmptyState';
import { frontendWorkspaceDataset } from '../data/internTasks';
import { projectPortfolioDataset } from '../data/projectData';
import type { TaskStatusFilter } from '../types/dashboard';
import { calculateDatasetSummary } from '../utils/validation';

export interface DashboardProps {
  searchQuery: string;
  onClearSearch: () => void;
  onNavigate: (page: NavPageId) => void;
}

const FILTER_LABELS: Record<Exclude<TaskStatusFilter, 'all'>, string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
  pending: 'Pending',
};

export function Dashboard({
  searchQuery,
  onClearSearch,
  onNavigate,
}: DashboardProps) {
  const [statusFilter, setStatusFilter] = useState<TaskStatusFilter>('all');
  const [showAllTasks, setShowAllTasks] = useState(false);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const searchedTasks = frontendWorkspaceDataset.items.filter((item) => {
    if (!normalizedQuery) {
      return true;
    }
    return (
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const filteredTasks =
    statusFilter === 'all'
      ? searchedTasks
      : searchedTasks.filter((item) => item.status === statusFilter);

  const filteredProjects = projectPortfolioDataset.items.filter((project) => {
    if (!normalizedQuery) {
      return true;
    }
    return (
      project.title.toLowerCase().includes(normalizedQuery) ||
      project.category.toLowerCase().includes(normalizedQuery)
    );
  });

  const summary = calculateDatasetSummary(searchedTasks);

  const handleToggleFilter = (target: Exclude<TaskStatusFilter, 'all'>) => {
    setStatusFilter((prev) => (prev === target ? 'all' : target));
  };

  const visibleTasks =
    statusFilter === 'all' && !showAllTasks && !normalizedQuery
      ? filteredTasks.slice(0, 5)
      : filteredTasks;

  const activeFilterLabel =
    statusFilter === 'all' ? null : FILTER_LABELS[statusFilter];

  return (
    <div className="page-stack">
      <section className="page-header" aria-labelledby="dashboard-welcome-title">
        <div className="page-header-copy">
          <h1 id="dashboard-welcome-title" className="page-title">
            Welcome, G VIVEK VARMA
          </h1>
          <p className="page-subtitle">
            Frontend Development Intern · Overview of your frontend workspace.
          </p>
        </div>
      </section>

      <section className="stats-grid" aria-label="Workspace statistics">
        <StatsCard
          label="Total Tasks"
          value={summary.total}
          subtitle={`${summary.completionRate}% overall completion`}
          icon={ListTodo}
          variant="hero"
          isActive={statusFilter === 'all'}
          onClick={() => setStatusFilter('all')}
        />
        <StatsCard
          label="Completed"
          value={summary.completed}
          subtitle="Finished tasks"
          icon={CheckCircle2}
          isActive={statusFilter === 'completed'}
          onClick={() => handleToggleFilter('completed')}
        />
        <StatsCard
          label="In Progress"
          value={summary.inProgress}
          subtitle="Currently active"
          icon={Clock}
          isActive={statusFilter === 'in_progress'}
          onClick={() => handleToggleFilter('in_progress')}
        />
        <StatsCard
          label="Pending"
          value={summary.pending}
          subtitle="Queued next"
          icon={CircleAlert}
          isActive={statusFilter === 'pending'}
          onClick={() => handleToggleFilter('pending')}
        />
      </section>

      {searchedTasks.length === 0 && filteredProjects.length === 0 ? (
        <EmptyState
          heading="No tasks available"
          message={`No workspace items matched "${searchQuery}". Clear the search filter to restore all records.`}
          actionLabel="Clear search"
          onAction={() => {
            setStatusFilter('all');
            onClearSearch();
          }}
        />
      ) : (
        <div className="dashboard-grid">
          <WorkspaceBreakdown items={searchedTasks} />

          {visibleTasks.length > 0 ? (
            <TaskList
              title="Recent Tasks"
              subtitle="Frontend Workspace · Click a card above to filter or expand a task"
              items={visibleTasks}
              activeFilterLabel={activeFilterLabel}
              onResetFilter={() => setStatusFilter('all')}
              onViewAll={
                statusFilter === 'all' && !normalizedQuery
                  ? () => setShowAllTasks((prev) => !prev)
                  : undefined
              }
              viewAllLabel={
                showAllTasks
                  ? 'Show less'
                  : `Show all (${filteredTasks.length})`
              }
            />
          ) : (
            <EmptyState
              heading="No matching tasks"
              message="No tasks match the active status or search filter."
              actionLabel="Reset filters"
              onAction={() => {
                setStatusFilter('all');
                onClearSearch();
              }}
            />
          )}

          {filteredProjects.length > 0 ? (
            <ProjectCard
              title="Project Progress"
              subtitle="Project Portfolio (fictional data)"
              items={filteredProjects.slice(0, 4)}
              onExplore={() => onNavigate('demo')}
            />
          ) : (
            <EmptyState
              heading="No matching projects"
              message={`No projects matched "${searchQuery}".`}
              actionLabel="Clear search"
              onAction={onClearSearch}
            />
          )}
        </div>
      )}
    </div>
  );
}
