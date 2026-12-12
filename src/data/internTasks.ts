import type { WorkspaceDataset } from '../types/dashboard';

/**
 * Fictional Dataset A representing a simulated frontend development sprint.
 */
export const frontendWorkspaceDataset: WorkspaceDataset = {
  id: 'frontend',
  label: 'Frontend Workspace',
  subtitle: 'Simulated sprint tasks (fictional demonstration data)',
  itemLabelSingular: 'Task',
  itemLabelPlural: 'Tasks',
  items: [
    {
      id: 'FW-101',
      title: 'Refine dashboard navigation',
      category: 'User Interface',
      status: 'completed',
      progress: 100,
      summary:
        'Aligned sidebar links, active indicators, and responsive drawer toggles.',
    },
    {
      id: 'FW-102',
      title: 'Improve mobile card layouts',
      category: 'Responsive Design',
      status: 'in_progress',
      progress: 70,
      summary:
        'Adapting two-column metric grids and stacked card rows for 320px–480px screens.',
    },
    {
      id: 'FW-103',
      title: 'Update reusable form controls',
      category: 'Components',
      status: 'completed',
      progress: 100,
      summary:
        'Standardized button heights, focus outlines, and accessible label bindings.',
    },
    {
      id: 'FW-104',
      title: 'Optimize image assets',
      category: 'Performance',
      status: 'pending',
      progress: 0,
      summary:
        'Scheduled audit for vector sizing, caching headers, and aspect-ratio containers.',
    },
    {
      id: 'FW-105',
      title: 'Review keyboard navigation',
      category: 'Accessibility',
      status: 'in_progress',
      progress: 50,
      summary:
        'Verifying logical tab order, Escape dismissal, and visible focus indicators.',
    },
    {
      id: 'FW-106',
      title: 'Validate contact form inputs',
      category: 'Validation',
      status: 'completed',
      progress: 100,
      summary:
        'Added runtime validation checks and clear inline recovery feedback.',
    },
    {
      id: 'FW-107',
      title: 'Improve empty-state layouts',
      category: 'User Experience',
      status: 'pending',
      progress: 0,
      summary:
        'Queued layout polish for zero-result search states and filter resets.',
    },
    {
      id: 'FW-108',
      title: 'Update component documentation',
      category: 'Documentation',
      status: 'completed',
      progress: 100,
      summary:
        'Documented typed component props, storage edge cases, and integration usage.',
    },
  ],
};
