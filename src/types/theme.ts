export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'crearemind-theme';

export const DEFAULT_THEME: Theme = 'light';

export interface ThemePersistenceStatus {
  /** Whether the current theme preference is saved in browser storage */
  persisted: boolean;
  /** Whether localStorage can be read and written without throwing */
  storageAvailable: boolean;
  /** Whether an invalid stored value was encountered and safely repaired */
  repairedInvalidValue: boolean;
  /** Whether an explicit preference exists in storage (vs first-visit default) */
  hasSavedPreference: boolean;
  /** Optional non-blocking status or warning message */
  message: string | null;
}

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  resetTheme: () => void;
  persistence: ThemePersistenceStatus;
}

export interface ThemeSwitcherProps {
  /** Currently active theme */
  theme: Theme;
  /** Callback invoked when the user selects a new theme */
  onThemeChange: (theme: Theme) => void;
  /** Visual presentation style */
  variant?: 'icon' | 'segmented';
  /** Disables interaction when true */
  disabled?: boolean;
  /** Optional custom CSS class name */
  className?: string;
  /** Accessible label for screen readers */
  ariaLabel?: string;
}
