import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { App } from '../App';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';
import { ThemeProvider } from '../context/ThemeProvider';
import { useTheme } from '../hooks/useTheme';
import { THEME_STORAGE_KEY } from '../types/theme';

function DualSyncedHarness() {
  const { theme, setTheme, resetTheme, persistence } = useTheme();
  return (
    <div>
      <span data-testid="current-theme">{theme}</span>
      <span data-testid="persisted-flag">
        {persistence.persisted ? 'yes' : 'no'}
      </span>
      {persistence.message && <span role="status">{persistence.message}</span>}
      <ThemeSwitcher
        theme={theme}
        onThemeChange={setTheme}
        ariaLabel="Control A"
      />
      <ThemeSwitcher
        theme={theme}
        onThemeChange={setTheme}
        variant="icon"
        ariaLabel="Control B"
      />
      <button type="button" onClick={resetTheme}>
        Reset
      </button>
    </div>
  );
}

describe('ThemeProvider integration & persistence', () => {
  it('initializes in light mode by default and persists switches to localStorage', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <DualSyncedHarness />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
    expect(document.documentElement.dataset.theme).toBe('light');

    const groupA = screen.getByRole('group', { name: 'Control A' });
    const darkBtn = within(groupA).getByRole('button', { name: 'Dark' });
    await user.click(darkBtn);

    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    const controlB = screen.getByRole('button', { name: 'Control B' });
    expect(controlB).toHaveAttribute('aria-pressed', 'true');
    await user.click(controlB);

    expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('light');
  });

  it('restores saved dark mode on mount and resets cleanly', async () => {
    const user = userEvent.setup();
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark');

    render(
      <ThemeProvider>
        <DualSyncedHarness />
      </ThemeProvider>,
    );

    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');

    await user.click(screen.getByRole('button', { name: 'Reset' }));
    expect(screen.getByTestId('current-theme')).toHaveTextContent('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();
  });

  it('handles storage exceptions without crashing and informs user', async () => {
    const user = userEvent.setup();
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('Blocked');
    });
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('Blocked');
    });

    render(
      <ThemeProvider>
        <DualSyncedHarness />
      </ThemeProvider>,
    );

    expect(screen.getByRole('status')).toHaveTextContent(/session only/i);

    await user.click(screen.getByRole('button', { name: 'Control B' }));
    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    expect(screen.getByTestId('persisted-flag')).toHaveTextContent('no');
  });

  it('handles rapid theme switching consistently', async () => {
    const user = userEvent.setup();
    render(
      <ThemeProvider>
        <DualSyncedHarness />
      </ThemeProvider>,
    );

    const toggle = screen.getByRole('button', { name: 'Control B' });
    await user.click(toggle);
    await user.click(toggle);
    await user.click(toggle);

    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');
  });

  it('synchronizes across tabs via storage events', () => {
    render(
      <ThemeProvider>
        <DualSyncedHarness />
      </ThemeProvider>,
    );

    act(() => {
      window.dispatchEvent(
        new StorageEvent('storage', {
          key: THEME_STORAGE_KEY,
          newValue: 'dark',
        }),
      );
    });

    expect(screen.getByTestId('current-theme')).toHaveTextContent('dark');
    expect(document.documentElement.dataset.theme).toBe('dark');
  });

  it('keeps header and appearance page controls synchronized in full App', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Workspace pages' });
    await user.click(within(nav).getByRole('button', { name: 'Appearance' }));
    expect(
      screen.getByRole('heading', { name: 'Appearance' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Select Dark Mode' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark');

    const headerGroup = screen.getByRole('group', {
      name: 'Header theme switcher',
    });
    const appearanceGroup = screen.getByRole('group', {
      name: 'Appearance theme switcher',
    });
    expect(
      within(headerGroup).getByRole('button', { name: 'Dark' }),
    ).toHaveAttribute('aria-pressed', 'true');
    expect(
      within(appearanceGroup).getByRole('button', { name: 'Dark' }),
    ).toHaveAttribute('aria-pressed', 'true');
  });
});
