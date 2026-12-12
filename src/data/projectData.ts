import type { WorkspaceDataset } from '../types/dashboard';

/**
 * Fictional Dataset B representing independent frontend project records.
 */
export const projectPortfolioDataset: WorkspaceDataset = {
  id: 'portfolio',
  label: 'Project Portfolio',
  subtitle: 'Simulated project catalog (fictional demonstration data)',
  itemLabelSingular: 'Project',
  itemLabelPlural: 'Projects',
  items: [
    {
      id: 'PP-201',
      title: 'Customer Support Portal',
      category: 'Web Application',
      status: 'completed',
      progress: 100,
      summary:
        'Self-service ticket triage interface with high-contrast light and dark modes.',
    },
    {
      id: 'PP-202',
      title: 'Product Analytics Dashboard',
      category: 'Analytics',
      status: 'in_progress',
      progress: 75,
      summary:
        'Responsive KPI summary cards and theme-aware category progress bars.',
    },
    {
      id: 'PP-203',
      title: 'Employee Directory',
      category: 'Internal Tool',
      status: 'completed',
      progress: 100,
      summary:
        'Searchable team roster with instant client-side filtering and empty states.',
    },
    {
      id: 'PP-204',
      title: 'Learning Resource Library',
      category: 'Education',
      status: 'pending',
      progress: 0,
      summary:
        'Structured reading workspace queued for responsive card grid integration.',
    },
    {
      id: 'PP-205',
      title: 'Inventory Overview',
      category: 'Management',
      status: 'in_progress',
      progress: 60,
      summary:
        'Stock status dashboard adapting multi-column layouts to mobile screens.',
    },
    {
      id: 'PP-206',
      title: 'Personal Finance Dashboard',
      category: 'Finance',
      status: 'completed',
      progress: 100,
      summary:
        'Monthly budget tracker utilizing CSS token themes and keyboard controls.',
    },
  ],
};
