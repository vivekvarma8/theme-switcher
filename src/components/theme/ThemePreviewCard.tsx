import { CheckCircle2, Moon, Sun } from 'lucide-react';
import type { Theme } from '../../types/theme';

export interface ThemePreviewCardProps {
  mode: Theme;
  selected: boolean;
  onSelect: (theme: Theme) => void;
}

export function ThemePreviewCard({
  mode,
  selected,
  onSelect,
}: ThemePreviewCardProps) {
  const isLight = mode === 'light';
  const title = isLight ? 'Light Mode' : 'Dark Mode';
  const description = isLight
    ? 'Crisp blue-gray canvas with white cards and royal blue accents.'
    : 'Deep slate surface with high-contrast text and soft indigo highlights.';

  return (
    <button
      type="button"
      className={`preview-card ${selected ? 'is-selected' : ''}`.trim()}
      onClick={() => onSelect(mode)}
      aria-pressed={selected}
      aria-label={`Select ${title}`}
    >
      <div
        className={`preview-mockup ${
          isLight ? 'preview-mockup--light' : 'preview-mockup--dark'
        }`}
        aria-hidden="true"
      >
        <div className="preview-mockup__sidebar">
          <div className="preview-mockup__bar preview-mockup__bar--accent" />
          <div className="preview-mockup__bar" />
          <div className="preview-mockup__bar" />
          <div className="preview-mockup__bar" />
        </div>
        <div className="preview-mockup__content">
          <div className="preview-mockup__topbar" />
          <div className="preview-mockup__cards">
            <div className="preview-mockup__card-hero" />
            <div className="preview-mockup__card" />
          </div>
        </div>
      </div>

      <div className="preview-card__footer">
        <div>
          <h3 className="preview-card__title">
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {isLight ? (
                <Sun size={16} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Moon size={16} strokeWidth={2} aria-hidden="true" />
              )}
              {title}
            </span>
          </h3>
          <p className="preview-card__desc">{description}</p>
        </div>

        <span
          className={`badge ${selected ? 'badge--in_progress' : 'badge--neutral'}`}
        >
          {selected && (
            <CheckCircle2 size={14} strokeWidth={2.2} aria-hidden="true" />
          )}
          {selected ? 'Active' : 'Select'}
        </span>
      </div>
    </button>
  );
}
