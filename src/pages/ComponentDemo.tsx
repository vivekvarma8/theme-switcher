import { useCallback, useEffect, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleAlert,
  Clock,
  ListTodo,
  RefreshCw,
} from 'lucide-react';
import { StatsCard } from '../components/dashboard/StatsCard';
import { TaskList } from '../components/dashboard/TaskList';
import { EmptyState } from '../components/states/EmptyState';
import { ErrorState } from '../components/states/ErrorState';
import { LoadingState } from '../components/states/LoadingState';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';
import { useTheme } from '../hooks/useTheme';
import { fetchWorkspaceDataset } from '../services/mockDataService';
import type {
  DatasetId,
  DatasetValidationResult,
  UIViewState,
  WorkspaceDataset,
} from '../types/dashboard';
import type { Theme } from '../types/theme';
import { calculateDatasetSummary } from '../utils/validation';

export function ComponentDemo() {
  const { theme, setTheme, persistence, resetTheme } = useTheme();
  const [independentTheme, setIndependentTheme] = useState<Theme>('light');
  const [previewPinned, setPreviewPinned] = useState(false);
  const [datasetId, setDatasetId] = useState<DatasetId>('frontend');
  const [viewState, setViewState] = useState<UIViewState>('normal');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [dataset, setDataset] = useState<WorkspaceDataset | null>(null);
  const [validation, setValidation] = useState<DatasetValidationResult | null>(
    null,
  );

  const loadDataset = useCallback(
    async (
      targetDataset: DatasetId,
      targetState: UIViewState,
      signal?: AbortSignal,
    ) => {
      setIsLoading(true);
      setErrorMessage(null);

      try {
        const response = await fetchWorkspaceDataset({
          datasetId: targetDataset,
          simulateState: targetState,
          delayMs: targetState === 'loading' ? 850 : 200,
          signal,
        });
        if (signal?.aborted) {
          return;
        }
        setDataset(response.dataset);
        setValidation(response.validation);
        setIsLoading(false);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setDataset(null);
        setValidation(null);
        setErrorMessage(
          err instanceof Error ? err.message : 'Unexpected loading error.',
        );
        setIsLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    const controller = new AbortController();
    void loadDataset(datasetId, viewState, controller.signal);
    return () => {
      controller.abort();
    };
  }, [datasetId, viewState, loadDataset]);

  const handleResetToNormal = () => {
    setViewState('normal');
  };

  const summary = calculateDatasetSummary(dataset?.items ?? []);

  const globalPersistenceText = !persistence.storageAvailable
    ? 'Session only (storage unavailable)'
    : persistence.persisted
      ? 'Saved on this device'
      : 'Default light mode';

  return (
    <div className="page-stack">
      <section className="page-header" aria-labelledby="demo-heading">
        <div className="page-header-copy">
          <h1 id="demo-heading" className="page-title">
            Component Demo
          </h1>
          <p className="page-subtitle">
            Test global theme controls, an isolated ThemeSwitcher instance, two
            fictional datasets, and UI error/loading states.
          </p>
        </div>
      </section>

      <section
        className="two-col-grid"
        aria-label="Global and standalone ThemeSwitcher controls"
      >
        <article className="card">
          <div className="section-card-header">
            <div>
              <h2 className="section-card-title">Global Theme Controls</h2>
              <p className="section-card-subtitle">
                Synchronized with the application header and Appearance page
              </p>
            </div>
          </div>

          <dl className="meta-list">
            <div className="meta-row">
              <dt>Global switcher</dt>
              <dd>
                <ThemeSwitcher
                  theme={theme}
                  onThemeChange={setTheme}
                  variant="segmented"
                  ariaLabel="Demo global theme switcher"
                />
              </dd>
            </div>
            <div className="meta-row">
              <dt>Current global theme</dt>
              <dd>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</dd>
            </div>
            <div className="meta-row">
              <dt>Preference status</dt>
              <dd>{globalPersistenceText}</dd>
            </div>
          </dl>

          <div style={{ marginTop: '16px' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={resetTheme}
            >
              <RefreshCw size={14} strokeWidth={2} aria-hidden="true" />
              <span>Reset preference</span>
            </button>
          </div>
        </article>

        <article className="card">
          <div className="section-card-header">
            <div>
              <h2 className="section-card-title">Standalone Component</h2>
              <p className="section-card-subtitle">
                Controlled via props without changing the global theme
              </p>
            </div>
            <ThemeSwitcher
              theme={independentTheme}
              onThemeChange={setIndependentTheme}
              variant="segmented"
              ariaLabel="Standalone component theme switcher"
            />
          </div>

          <div
            className={`isolated-preview isolated-preview--${independentTheme}`}
            data-testid="isolated-preview-panel"
            data-preview-theme={independentTheme}
          >
            <div className="isolated-preview__header">
              <div>
                <h3 className="isolated-preview__title">Workspace Preview</h3>
                <p className="isolated-preview__body">
                  Updates locally via ThemeSwitcher props while preserving your
                  global preference.
                </p>
              </div>
              <span className="isolated-preview__badge">
                {independentTheme === 'dark' ? 'Dark Mode' : 'Light Mode'}
              </span>
            </div>

            <div className="isolated-preview__footer">
              <div className="isolated-preview__stat">
                <span className="isolated-preview__stat-label">
                  Sprint Progress
                </span>
                <strong className="isolated-preview__stat-value">75%</strong>
              </div>

              <button
                type="button"
                className="isolated-preview__btn"
                onClick={() => setPreviewPinned((prev) => !prev)}
                aria-pressed={previewPinned}
              >
                {previewPinned ? 'Pinned' : 'Pin card'}
              </button>
            </div>
          </div>
        </article>
      </section>

      <section className="card" aria-label="Dataset and application state controls">
        <div className="demo-toolbar">
          <div className="control-group" role="group" aria-label="Dataset selector">
            <span className="control-label">Dataset</span>
            <button
              type="button"
              className={`btn btn-sm ${
                datasetId === 'frontend' ? 'btn-primary' : 'btn-secondary'
              }`}
              onClick={() => setDatasetId('frontend')}
              aria-pressed={datasetId === 'frontend'}
            >
              Frontend Workspace
            </button>
            <button
              type="button"
              className={`btn btn-sm ${
                datasetId === 'portfolio' ? 'btn-primary' : 'btn-secondary'
              }`}
              onClick={() => setDatasetId('portfolio')}
              aria-pressed={datasetId === 'portfolio'}
            >
              Project Portfolio
            </button>
          </div>

          <div
            className="control-group"
            role="group"
            aria-label="Application state simulator"
          >
            <span className="control-label">State</span>
            {(
              [
                ['normal', 'Normal'],
                ['loading', 'Loading'],
                ['empty', 'Empty'],
                ['error', 'Error'],
                ['invalid', 'Invalid Input'],
              ] as Array<[UIViewState, string]>
            ).map(([stateKey, label]) => (
              <button
                key={stateKey}
                type="button"
                className={`btn btn-sm ${
                  viewState === stateKey ? 'btn-primary' : 'btn-secondary'
                }`}
                onClick={() => setViewState(stateKey)}
                aria-pressed={viewState === stateKey}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {viewState === 'loading' || isLoading ? (
        <LoadingState
          message={`Loading ${
            datasetId === 'frontend' ? 'Frontend Workspace' : 'Project Portfolio'
          }...`}
        />
      ) : errorMessage ? (
        <ErrorState
          heading="Something went wrong"
          message={errorMessage}
          retryLabel="Retry loading"
          onRetry={handleResetToNormal}
        />
      ) : !dataset || dataset.items.length === 0 ? (
        <EmptyState
          heading="No items available"
          message="The selected dataset returned zero records. Restore sample data to return to the normal view."
          actionLabel="Restore sample data"
          onAction={handleResetToNormal}
        />
      ) : (
        <div className="page-stack">
          {validation && validation.issues.length > 0 && (
            <div
              className="storage-banner"
              role="status"
              aria-live="polite"
              style={{ alignItems: 'flex-start' }}
            >
              <AlertTriangle
                size={18}
                strokeWidth={2}
                style={{ flexShrink: 0, marginTop: '2px' }}
                aria-hidden="true"
              />
              <div>
                <strong>
                  Runtime validation handled {validation.issues.length} invalid
                  field(s) safely:
                </strong>
                <ul className="validation-list">
                  {validation.issues.map((issue, idx) => (
                    <li key={`${issue.field}-${idx}`}>
                      Item #{issue.index + 1} ({issue.field}): {issue.reason}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          <div className="stats-grid">
            <StatsCard
              label={`Total ${dataset.itemLabelPlural}`}
              value={summary.total}
              subtitle={dataset.label}
              icon={ListTodo}
              variant="hero"
            />
            <StatsCard
              label="Completed"
              value={summary.completed}
              subtitle={`${summary.completionRate}% completion rate`}
              icon={CheckCircle2}
            />
            <StatsCard
              label="In Progress"
              value={summary.inProgress}
              subtitle="Currently active"
              icon={Clock}
            />
            <StatsCard
              label="Pending"
              value={summary.pending}
              subtitle="Queued next"
              icon={CircleAlert}
            />
          </div>

          <TaskList
            title={dataset.label}
            subtitle={dataset.subtitle}
            items={dataset.items}
          />
        </div>
      )}
    </div>
  );
}
