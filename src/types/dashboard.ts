export type TaskStatus = 'completed' | 'in_progress' | 'pending';

export type TaskStatusFilter = 'all' | TaskStatus;

export type DatasetId = 'frontend' | 'portfolio';

export type UIViewState = 'normal' | 'loading' | 'empty' | 'error' | 'invalid';

export interface WorkspaceItem {
  id: string;
  title: string;
  category: string;
  status: TaskStatus;
  progress: number;
  summary?: string;
}

export interface DatasetSummary {
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  completionRate: number;
}

export interface WorkspaceDataset {
  id: DatasetId;
  label: string;
  subtitle: string;
  itemLabelSingular: string;
  itemLabelPlural: string;
  items: WorkspaceItem[];
}

export interface ValidationIssue {
  index: number;
  field: string;
  reason: string;
}

export interface DatasetValidationResult {
  validItems: WorkspaceItem[];
  issues: ValidationIssue[];
  wasSanitized: boolean;
  isFatalInvalid: boolean;
}
