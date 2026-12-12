import { RefreshCw } from 'lucide-react';
import { ThemePreviewCard } from '../components/theme/ThemePreviewCard';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';
import { useTheme } from '../hooks/useTheme';

export function Appearance() {
  const { theme, setTheme, resetTheme, persistence } = useTheme();

  const persistenceSummary = !persistence.storageAvailable
    ? 'Browser storage is unavailable. Your theme choice applies to this session only.'
    : persistence.hasSavedPreference
      ? 'Your appearance preference is saved on this device.'
      : 'Using default light mode. Select a theme to save your preference.';

  return (
    <div className="page-stack">
      <section className="page-header" aria-labelledby="appearance-heading">
        <div className="page-header-copy">
          <h1 id="appearance-heading" className="page-title">
            Appearance
          </h1>
          <p className="page-subtitle">
            Choose how your workspace looks across light and dark modes.
          </p>
        </div>

        <div className="page-header-actions">
          <ThemeSwitcher
            theme={theme}
            onThemeChange={setTheme}
            variant="segmented"
            ariaLabel="Appearance theme switcher"
          />
          <button
            type="button"
            className="btn btn-secondary"
            onClick={resetTheme}
          >
            <RefreshCw size={15} strokeWidth={2} aria-hidden="true" />
            <span>Reset preference</span>
          </button>
        </div>
      </section>

      <section className="two-col-grid" aria-label="Theme preview selection">
        <ThemePreviewCard
          mode="light"
          selected={theme === 'light'}
          onSelect={setTheme}
        />
        <ThemePreviewCard
          mode="dark"
          selected={theme === 'dark'}
          onSelect={setTheme}
        />
      </section>

      <section className="two-col-grid" aria-label="Preference and application details">
        <article className="card">
          <div className="section-card-header">
            <div>
              <h2 className="section-card-title">Preference Status</h2>
              <p className="section-card-subtitle">{persistenceSummary}</p>
            </div>
          </div>

          <dl className="meta-list">
            <div className="meta-row">
              <dt>Current theme</dt>
              <dd>{theme === 'dark' ? 'Dark Mode' : 'Light Mode'}</dd>
            </div>
            <div className="meta-row">
              <dt>Persistence</dt>
              <dd>
                {persistence.persisted
                  ? 'Saved on this device'
                  : persistence.storageAvailable
                    ? 'Default (not overridden)'
                    : 'Session only'}
              </dd>
            </div>
          </dl>
        </article>

        <article className="card">
          <div className="section-card-header">
            <div>
              <h2 className="section-card-title">Application Information</h2>
              <p className="section-card-subtitle">
                Independent frontend assessment prototype
              </p>
            </div>
          </div>

          <dl className="meta-list">
            <div className="meta-row">
              <dt>Project</dt>
              <dd>Creare Mind - Theme Switcher</dd>
            </div>
            <div className="meta-row">
              <dt>Assessment</dt>
              <dd>FE-020 · Frontend Development</dd>
            </div>
            <div className="meta-row">
              <dt>Developer</dt>
              <dd>G VIVEK VARMA · Frontend Development Intern</dd>
            </div>
          </dl>
        </article>
      </section>
    </div>
  );
}
