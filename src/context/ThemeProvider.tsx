import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { ThemeContext } from './ThemeContext';
import {
  DEFAULT_THEME,
  THEME_STORAGE_KEY,
  type Theme,
  type ThemeContextValue,
  type ThemePersistenceStatus,
} from '../types/theme';
import {
  applyThemeToDocument,
  clearStoredTheme,
  isValidTheme,
  normalizeTheme,
  readStoredTheme,
  saveStoredTheme,
} from '../utils/themeStorage';

export interface ThemeProviderProps {
  children: ReactNode;
  /** Optional custom localStorage key (defaults to "crearemind-theme") */
  storageKey?: string;
  /** Optional initial override primarily for testing */
  initialTheme?: Theme;
}

export function ThemeProvider({
  children,
  storageKey = THEME_STORAGE_KEY,
  initialTheme,
}: ThemeProviderProps) {
  const [initialRead] = useState(() => {
    const result = readStoredTheme(storageKey);
    if (initialTheme && isValidTheme(initialTheme)) {
      return {
        theme: initialTheme,
        persistence: result.persistence,
      };
    }
    return result;
  });

  const [theme, setThemeState] = useState<Theme>(initialRead.theme);
  const [persistence, setPersistence] = useState<ThemePersistenceStatus>(
    initialRead.persistence,
  );

  // Track the latest theme synchronously to keep rapid toggle calls consistent.
  const themeRef = useRef<Theme>(theme);
  themeRef.current = theme;

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const setTheme = useCallback(
    (nextTheme: Theme) => {
      const safeTheme = normalizeTheme(nextTheme);
      themeRef.current = safeTheme;
      setThemeState(safeTheme);
      applyThemeToDocument(safeTheme);

      const status = saveStoredTheme(safeTheme, storageKey);
      setPersistence(status);
    },
    [storageKey],
  );

  const toggleTheme = useCallback(() => {
    const nextTheme: Theme = themeRef.current === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
  }, [setTheme]);

  const resetTheme = useCallback(() => {
    themeRef.current = DEFAULT_THEME;
    setThemeState(DEFAULT_THEME);
    applyThemeToDocument(DEFAULT_THEME);

    const status = clearStoredTheme(storageKey);
    setPersistence(status);
  }, [storageKey]);

  // Synchronize theme changes made in other browser tabs.
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    const handleStorageChange = (event: StorageEvent) => {
      if (event.key !== storageKey) {
        return;
      }

      if (event.newValue === null) {
        themeRef.current = DEFAULT_THEME;
        setThemeState(DEFAULT_THEME);
        applyThemeToDocument(DEFAULT_THEME);
        setPersistence({
          persisted: false,
          storageAvailable: true,
          repairedInvalidValue: false,
          hasSavedPreference: false,
          message: null,
        });
        return;
      }

      if (isValidTheme(event.newValue)) {
        themeRef.current = event.newValue;
        setThemeState(event.newValue);
        applyThemeToDocument(event.newValue);
        setPersistence({
          persisted: true,
          storageAvailable: true,
          repairedInvalidValue: false,
          hasSavedPreference: true,
          message: null,
        });
      } else {
        const repaired = readStoredTheme(storageKey);
        themeRef.current = repaired.theme;
        setThemeState(repaired.theme);
        applyThemeToDocument(repaired.theme);
        setPersistence(repaired.persistence);
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [storageKey]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      toggleTheme,
      resetTheme,
      persistence,
    }),
    [theme, setTheme, toggleTheme, resetTheme, persistence],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}
