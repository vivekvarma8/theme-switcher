import { frontendWorkspaceDataset } from '../data/internTasks';
import { projectPortfolioDataset } from '../data/projectData';
import type {
  DatasetId,
  DatasetValidationResult,
  UIViewState,
  WorkspaceDataset,
} from '../types/dashboard';
import { validateWorkspaceItems } from '../utils/validation';

const DATASETS: Record<DatasetId, WorkspaceDataset> = {
  frontend: frontendWorkspaceDataset,
  portfolio: projectPortfolioDataset,
};

export interface FetchDatasetOptions {
  datasetId: DatasetId;
  simulateState?: UIViewState;
  delayMs?: number;
  signal?: AbortSignal;
}

export interface FetchDatasetResponse {
  dataset: WorkspaceDataset;
  validation: DatasetValidationResult;
}

const MALFORMED_SAMPLE_ITEMS: unknown[] = [
  {
    id: 'ERR-01',
    title: 'Sanitized sprint record',
    category: 'Validation Demo',
    status: 'unknown-status',
    progress: 145,
  },
  {
    id: '',
    title: 'Record without ID',
    category: 'Validation Demo',
    status: 'pending',
    progress: 10,
  },
  {
    id: 'ERR-03',
    title: 'Clamped percentage record',
    category: 'Validation Demo',
    status: 'in_progress',
    progress: -20,
  },
  null,
];

export function getDatasetSync(datasetId: DatasetId): WorkspaceDataset {
  return DATASETS[datasetId] ?? frontendWorkspaceDataset;
}

export function fetchWorkspaceDataset({
  datasetId,
  simulateState = 'normal',
  delayMs = 400,
  signal,
}: FetchDatasetOptions): Promise<FetchDatasetResponse> {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Request aborted', 'AbortError'));
      return;
    }

    const baseDataset = getDatasetSync(datasetId);

    const timer = window.setTimeout(() => {
      if (signal?.aborted) {
        reject(new DOMException('Request aborted', 'AbortError'));
        return;
      }

      if (simulateState === 'error') {
        reject(
          new Error(
            'Unable to load simulated workspace records. Use Retry to recover.',
          ),
        );
        return;
      }

      if (simulateState === 'empty') {
        const validation = validateWorkspaceItems([]);
        resolve({
          dataset: {
            ...baseDataset,
            items: validation.validItems,
          },
          validation,
        });
        return;
      }

      if (simulateState === 'invalid') {
        const validation = validateWorkspaceItems(MALFORMED_SAMPLE_ITEMS);
        resolve({
          dataset: {
            ...baseDataset,
            items: validation.validItems,
          },
          validation,
        });
        return;
      }

      const validation = validateWorkspaceItems(baseDataset.items);
      resolve({
        dataset: {
          ...baseDataset,
          items: validation.validItems,
        },
        validation,
      });
    }, delayMs);

    signal?.addEventListener(
      'abort',
      () => {
        window.clearTimeout(timer);
        reject(new DOMException('Request aborted', 'AbortError'));
      },
      { once: true },
    );
  });
}
