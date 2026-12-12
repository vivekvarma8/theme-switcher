import { describe, expect, it, vi } from 'vitest';
import { THEME_STORAGE_KEY } from '../types/theme';
import {
  applyThemeToDocument,
  clearStoredTheme,
  isValidTheme,
  normalizeTheme,
  readStoredTheme,
  saveStoredTheme,
} from '../utils/themeStorage';

describe('themeStorage utilities', () => {
  it('validates light and dark as the only accepted theme values', () => {
    expect(isValidTheme('light')).toBe(true);
    expect(isValidTheme('dark')).toBe(true);
    expect(isValidTheme('blue')).toBe(false);
    expect(isValidTheme('undefined')).toBe(false);
    expect(isValidTheme(null)).toBe(false);
    expect(normalizeTheme('invalid-theme')).toBe('light');
  });

  it('defaults to light mode when no preference exists in localStorage', () => {
    const result = readStoredTheme();
    expect(result.theme).toBe('light');
    expect(result.persistence.storageAvailable).toBe(true);
    expect(result.persistence.hasSavedPreference).toBe(false);
    expect(result.persistence.repairedInvalidValue).toBe(false);
  });

  it('restores saved light and dark preferences correctly', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');
    expect(readStoredTheme().theme).toBe('dark');
    expect(readStoredTheme().persistence.persisted).toBe(true);

    window.localStorage.setItem(THEME_STORAGE_KEY, 'light');
    expect(readStoredTheme().theme).toBe('light');
    expect(readStoredTheme().persistence.persisted).toBe(true);
  });

  it.each(['blue', 'undefined', 'null', 'invalid-theme', ''])(
    'falls back to light mode and repairs invalid stored value "%s"',
    (badValue) => {
      window.localStorage.setItem(THEME_STORAGE_KEY, badValue);
      const result = readStoredTheme();

      expect(result.theme).toBe('light');
      expect(result.persistence.repairedInvalidValue).toBe(true);
      expect(result.persistence.persisted).toBe(false);
      expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
    },
  );

  it('saves and clears theme preferences cleanly', () => {
    const saveStatus = saveStoredTheme('dark');
    expect(saveStatus.persisted).toBe(true);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    const clearStatus = clearStoredTheme();
    expect(clearStatus.persisted).toBe(false);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });

  it('handles localStorage exceptions gracefully without crashing', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('SecurityError: storage blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('QuotaExceededError');
    });

    const readResult = readStoredTheme();
    expect(readResult.theme).toBe('light');
    expect(readResult.persistence.storageAvailable).toBe(false);
    expect(readResult.persistence.message).toBeTruthy();

    const saveResult = saveStoredTheme('dark');
    expect(saveResult.persisted).toBe(false);
    expect(saveResult.storageAvailable).toBe(false);
    expect(saveResult.message).toBeTruthy();
  });

  it('applies theme to document.documentElement.dataset.theme', () => {
    applyThemeToDocument('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');

    applyThemeToDocument('light');
    expect(document.documentElement.dataset.theme).toBe('light');
  });
});
