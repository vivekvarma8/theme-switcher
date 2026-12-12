import type {
  DatasetSummary,
  DatasetValidationResult,
  TaskStatus,
  ValidationIssue,
  WorkspaceItem,
} from '../types/dashboard';

const VALID_STATUSES: ReadonlySet<TaskStatus> = new Set([
  'completed',
  'in_progress',
  'pending',
]);

export function isValidTaskStatus(value: unknown): value is TaskStatus {
  return typeof value === 'string' && VALID_STATUSES.has(value as TaskStatus);
}

export function clampProgress(value: unknown): number | null {
  if (
    typeof value !== 'number' ||
    Number.isNaN(value) ||
    !Number.isFinite(value)
  ) {
    return null;
  }
  return Math.min(100, Math.max(0, Math.round(value)));
}

/**
 * Validates and sanitizes raw workspace records at runtime so malformed
 * payloads fall back safely without crashing the UI.
 */
export function validateWorkspaceItems(rawInput: unknown): DatasetValidationResult {
  if (!Array.isArray(rawInput)) {
    return {
      validItems: [],
      issues: [
        {
          index: -1,
          field: 'items',
          reason: 'Expected an array of workspace items.',
        },
      ],
      wasSanitized: false,
      isFatalInvalid: true,
    };
  }

  const validItems: WorkspaceItem[] = [];
  const issues: ValidationIssue[] = [];
  let wasSanitized = false;

  rawInput.forEach((rawItem, index) => {
    if (typeof rawItem !== 'object' || rawItem === null) {
      issues.push({
        index,
        field: 'item',
        reason: 'Entry is not a valid object and was skipped.',
      });
      return;
    }

    const record = rawItem as Record<string, unknown>;
    const id =
      typeof record.id === 'string' && record.id.trim().length > 0
        ? record.id.trim()
        : null;
    const title =
      typeof record.title === 'string' && record.title.trim().length > 0
        ? record.title.trim()
        : null;

    if (!id || !title) {
      issues.push({
        index,
        field: !id ? 'id' : 'title',
        reason: 'Missing required identifier or title; entry skipped.',
      });
      return;
    }

    let status: TaskStatus = 'pending';
    if (isValidTaskStatus(record.status)) {
      status = record.status;
    } else {
      issues.push({
        index,
        field: 'status',
        reason: `Invalid status "${String(record.status)}"; defaulted to "pending".`,
      });
      wasSanitized = true;
    }

    const clamped = clampProgress(record.progress);
    let progress = status === 'completed' ? 100 : 0;
    if (clamped !== null) {
      if (clamped !== record.progress) {
        issues.push({
          index,
          field: 'progress',
          reason: `Progress "${String(record.progress)}" clamped to ${clamped}%.`,
        });
        wasSanitized = true;
      }
      progress = clamped;
    } else {
      issues.push({
        index,
        field: 'progress',
        reason: `Invalid progress "${String(record.progress)}"; defaulted to ${progress}%.`,
      });
      wasSanitized = true;
    }

    const category =
      typeof record.category === 'string' && record.category.trim().length > 0
        ? record.category.trim()
        : 'General';

    const summary =
      typeof record.summary === 'string' && record.summary.trim().length > 0
        ? record.summary.trim()
        : undefined;

    validItems.push({
      id,
      title,
      category,
      status,
      progress,
      ...(summary ? { summary } : {}),
    });
  });

  const isFatalInvalid = rawInput.length > 0 && validItems.length === 0;

  return {
    validItems,
    issues,
    wasSanitized,
    isFatalInvalid,
  };
}

export function calculateDatasetSummary(items: WorkspaceItem[]): DatasetSummary {
  const total = items.length;
  const completed = items.filter((item) => item.status === 'completed').length;
  const inProgress = items.filter((item) => item.status === 'in_progress').length;
  const pending = items.filter((item) => item.status === 'pending').length;
  const completionRate =
    total === 0 ? 0 : Math.round((completed / total) * 100);

  return {
    total,
    completed,
    inProgress,
    pending,
    completionRate,
  };
}
