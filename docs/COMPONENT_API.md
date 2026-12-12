# Component API — ThemeSwitcher Module

**Project:** Creare Mind - Theme Switcher  
**Module Location:** `src/components/theme/`  
**Developer:** G VIVEK VARMA

---

## 1. Component Purpose

`ThemeSwitcher` provides an accessible Light/Dark theme control decoupled from application data and routing. It can be controlled either by `ThemeProvider` via `useTheme()` or by any parent component's local state.

All module exports are available from `src/components/theme/index.ts`.

## 2. Typed Props (`src/types/theme.ts`)

```typescript
export type Theme = 'light' | 'dark';

export interface ThemeSwitcherProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  variant?: 'icon' | 'segmented';
  disabled?: boolean;
  className?: string;
  ariaLabel?: string;
}
```

| Prop | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `theme` | `'light' \| 'dark'` | Yes | — | Active theme value. |
| `onThemeChange` | `(theme: Theme) => void` | Yes | — | Callback invoked when the user chooses a new theme. |
| `variant` | `'icon' \| 'segmented'` | No | `'segmented'` | Renders either a two-option Light/Dark pill or a single toggle button. |
| `disabled` | `boolean` | No | `false` | Disables interaction and blocks `onThemeChange`. |
| `className` | `string` | No | `''` | Optional class appended to the wrapper element. |
| `ariaLabel` | `string` | No | `'Theme selection'` (segmented) / `'Switch to dark/light mode'` (icon) | Accessible label for assistive technologies. |

## 3. Usage Examples

### Connected to `ThemeProvider`

```tsx
import { ThemeProvider, ThemeSwitcher, useTheme } from './components/theme';

function HeaderControls() {
  const { theme, setTheme } = useTheme();

  return (
    <ThemeSwitcher
      theme={theme}
      onThemeChange={setTheme}
      variant="segmented"
      ariaLabel="Header theme switcher"
    />
  );
}

export function App() {
  return (
    <ThemeProvider>
      <HeaderControls />
    </ThemeProvider>
  );
}
```

### Independent Usage (Without `ThemeProvider`)

```tsx
import { useState } from 'react';
import { ThemeSwitcher, type Theme } from './components/theme';

export function PreviewCard() {
  const [previewTheme, setPreviewTheme] = useState<Theme>('light');

  return (
    <ThemeSwitcher
      theme={previewTheme}
      onThemeChange={setPreviewTheme}
      variant="icon"
      ariaLabel="Preview theme toggle"
    />
  );
}
```

## 4. `ThemeProvider` and `useTheme()`

`ThemeProvider` accepts `{ children, storageKey = 'crearemind-theme', initialTheme }`.

`useTheme()` returns:

- `theme`: `'light' | 'dark'`
- `setTheme(theme: Theme)`: Applies theme to `document.documentElement.dataset.theme` and saves to `localStorage`.
- `toggleTheme()`: Toggles between `'light'` and `'dark'`.
- `resetTheme()`: Clears `crearemind-theme` from `localStorage` and restores `'light'`.
- `persistence`: `{ persisted, storageAvailable, repairedInvalidValue, hasSavedPreference, message }`.

## 5. Storage & Accessibility Behavior

- **First Visit:** Defaults to `'light'` without writing to `localStorage` until the user makes an explicit selection.
- **Invalid Stored Values:** `readStoredTheme()` removes invalid values (`'blue'`, `'undefined'`, `'null'`, `'invalid-theme'`) and defaults to `'light'`.
- **Blocked Storage:** Wrapped in `try/catch`; switching still updates UI state in memory and reports `persisted: false`.
- **Keyboard Support:** Native `<button type="button">` elements support `Tab`, `Enter`, and `Space`, plus `ArrowLeft` / `ArrowRight` in `segmented` mode, with `aria-pressed` state attributes.
