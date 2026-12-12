import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  type Theme,
  type ThemePersistenceStatus,
} from '../types/theme';

export function isValidTheme(value: unknown): value is Theme {
  return value === 'light' || value === 'dark';
}

export function normalizeTheme(value: unknown): Theme {
  return isValidTheme(value) ? value : DEFAULT_THEME;
}

export interface ReadThemeResult {
  theme: Theme;
  persistence: ThemePersistenceStatus;
}

function getStorageSafely(): Storage | null {
  if (typeof window === 'undefined') {
    return null;
  }
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

/**
 * Reads the persisted theme from localStorage, falling back safely to Light Mode
 * if storage is unavailable or contains a corrupted/invalid value.
 */
export function readStoredTheme(
  storageKey: string = THEME_STORAGE_KEY,
): ReadThemeResult {
  const storage = getStorageSafely();
  if (!storage) {
    return {
      theme: DEFAULT_THEME,
      persistence: {
        persisted: false,
        storageAvailable: false,
        repairedInvalidValue: false,
        hasSavedPreference: false,
        message:
          'Browser storage is unavailable. Theme changes apply to the current session only.',
      },
    };
  }

  try {
    const rawValue = storage.getItem(storageKey);

    if (rawValue === null) {
      return {
        theme: DEFAULT_THEME,
        persistence: {
          persisted: false,
          storageAvailable: true,
          repairedInvalidValue: false,
          hasSavedPreference: false,
          message: null,
        },
      };
    }

    if (isValidTheme(rawValue)) {
      return {
        theme: rawValue,
        persistence: {
          persisted: true,
          storageAvailable: true,
          repairedInvalidValue: false,
          hasSavedPreference: true,
          message: null,
        },
      };
    }

    // Remove invalid stored preference so future loads start clean.
    try {
      storage.removeItem(storageKey);
    } catch {
      // Ignore cleanup failures when storage is partially restricted.
    }

    return {
      theme: DEFAULT_THEME,
      persistence: {
        persisted: false,
        storageAvailable: true,
        repairedInvalidValue: true,
        hasSavedPreference: false,
        message:
          'An invalid saved theme preference was detected and safely reset to Light Mode.',
      },
    };
  } catch {
    return {
      theme: DEFAULT_THEME,
      persistence: {
        persisted: false,
        storageAvailable: false,
        repairedInvalidValue: false,
        hasSavedPreference: false,
        message:
          'Browser storage access was blocked. Theme changes apply to the current session only.',
      },
    };
  }
}

/**
 * Persists a validated theme preference to localStorage without throwing.
 */
export function saveStoredTheme(
  theme: Theme,
  storageKey: string = THEME_STORAGE_KEY,
): ThemePersistenceStatus {
  const safeTheme = normalizeTheme(theme);
  const storage = getStorageSafely();

  if (!storage) {
    return {
      persisted: false,
      storageAvailable: false,
      repairedInvalidValue: !isValidTheme(theme),
      hasSavedPreference: false,
      message:
        'Browser storage is unavailable. Your selected theme is active for this session only.',
    };
  }

  try {
    storage.setItem(storageKey, safeTheme);
    return {
      persisted: true,
      storageAvailable: true,
      repairedInvalidValue: !isValidTheme(theme),
      hasSavedPreference: true,
      message: null,
    };
  } catch {
    return {
      persisted: false,
      storageAvailable: false,
      repairedInvalidValue: !isValidTheme(theme),
      hasSavedPreference: false,
      message:
        'Unable to save preference to localStorage. Your selected theme is active for this session only.',
    };
  }
}

/**
 * Clears any saved theme preference from localStorage.
 */
export function clearStoredTheme(
  storageKey: string = THEME_STORAGE_KEY,
): ThemePersistenceStatus {
  const storage = getStorageSafely();

  if (!storage) {
    return {
      persisted: false,
      storageAvailable: false,
      repairedInvalidValue: false,
      hasSavedPreference: false,
      message:
        'Browser storage is unavailable. Theme reset to default Light Mode for this session.',
    };
  }

  try {
    storage.removeItem(storageKey);
    return {
      persisted: false,
      storageAvailable: true,
      repairedInvalidValue: false,
      hasSavedPreference: false,
      message: null,
    };
  } catch {
    return {
      persisted: false,
      storageAvailable: false,
      repairedInvalidValue: false,
      hasSavedPreference: false,
      message:
        'Could not clear browser storage, but theme was reset to Light Mode for this session.',
    };
  }
}

/**
 * Applies the active theme attribute to document.documentElement.
 */
export function applyThemeToDocument(theme: Theme): void {
  if (typeof document === 'undefined') {
    return;
  }
  document.documentElement.dataset.theme = normalizeTheme(theme);
}
