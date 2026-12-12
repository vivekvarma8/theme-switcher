import type { KeyboardEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import type { Theme, ThemeSwitcherProps } from '../../types/theme';

/**
 * Standalone, reusable Light/Dark ThemeSwitcher component.
 * Independent of application-specific data so it can be embedded in headers,
 * settings pages, or external React applications.
 */
export function ThemeSwitcher({
  theme,
  onThemeChange,
  variant = 'segmented',
  disabled = false,
  className = '',
  ariaLabel,
}: ThemeSwitcherProps) {
  const handleSelect = (nextTheme: Theme) => {
    if (disabled || nextTheme === theme) {
      return;
    }
    onThemeChange(nextTheme);
  };

  const handleToggle = () => {
    if (disabled) {
      return;
    }
    onThemeChange(theme === 'light' ? 'dark' : 'light');
  };

  const handleSegmentKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    currentOption: Theme,
  ) => {
    if (disabled) {
      return;
    }
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      const targetTheme: Theme = currentOption === 'light' ? 'dark' : 'light';
      onThemeChange(targetTheme);
    }
  };

  if (variant === 'icon') {
    const isDark = theme === 'dark';
    const nextLabel = isDark ? 'Switch to light mode' : 'Switch to dark mode';

    return (
      <div className={`theme-switcher ${className}`.trim()}>
        <button
          type="button"
          className="theme-switcher__icon-btn"
          onClick={handleToggle}
          disabled={disabled}
          aria-pressed={isDark}
          aria-label={ariaLabel ?? nextLabel}
          title={nextLabel}
        >
          {isDark ? (
            <Sun size={18} strokeWidth={2} aria-hidden="true" />
          ) : (
            <Moon size={18} strokeWidth={2} aria-hidden="true" />
          )}
          <span>{isDark ? 'Light' : 'Dark'}</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className={`theme-switcher theme-switcher--segmented ${className}`.trim()}
      role="group"
      aria-label={ariaLabel ?? 'Theme selection'}
    >
      <button
        type="button"
        className={`theme-switcher__segment ${
          theme === 'light' ? 'is-selected' : ''
        }`.trim()}
        onClick={() => handleSelect('light')}
        onKeyDown={(e) => handleSegmentKeyDown(e, 'light')}
        disabled={disabled}
        aria-pressed={theme === 'light'}
      >
        <Sun size={16} strokeWidth={2} aria-hidden="true" />
        <span>Light</span>
      </button>

      <button
        type="button"
        className={`theme-switcher__segment ${
          theme === 'dark' ? 'is-selected' : ''
        }`.trim()}
        onClick={() => handleSelect('dark')}
        onKeyDown={(e) => handleSegmentKeyDown(e, 'dark')}
        disabled={disabled}
        aria-pressed={theme === 'dark'}
      >
        <Moon size={16} strokeWidth={2} aria-hidden="true" />
        <span>Dark</span>
      </button>
    </div>
  );
}
