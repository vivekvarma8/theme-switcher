# Creare Mind - Theme Switcher

A standalone React and TypeScript frontend prototype demonstrating persistent light and dark theme preferences, reusable components and responsive interface design.

## Overview

This project was built for the FE-020 Frontend Development individual internship assessment. It simulates a workspace dashboard in an independent environment using fictional datasets and browser `localStorage`, with no connection to Creare Mind APIs, databases or authentication systems.

## Features

- Light and dark theme switching applied globally via `document.documentElement.dataset.theme` and CSS custom properties.
- Persistent theme preference stored in browser `localStorage` under `crearemind-theme`, restored prior to first paint to prevent theme flickering.
- Safe fallback handling for missing, invalid or blocked browser storage, plus a reset preference action and cross-tab synchronization.
- Standalone `ThemeSwitcher` component accepting typed props (`segmented` and `icon` variants, `disabled` state, custom `ariaLabel`, and keyboard support).
- Responsive mobile-first layout featuring a single-row mobile header with expandable search toggle, body-scroll-locked navigation drawer, two-column mobile statistics grid, interactive card status filtering, and expandable task summaries.
- Three focused pages: Dashboard, Appearance (interactive theme previews and application info), and Component Demo (including an isolated interactive preview card).
- Two independent fictional datasets (Frontend Workspace and Project Portfolio) with Normal, Loading, Empty, Error (with retry) and Invalid Input states.

## Technology Stack

- React 18
- TypeScript (strict mode)
- Vite 6
- CSS custom properties
- Lucide React
- Vitest and React Testing Library
- ESLint 9

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Available Scripts

- `npm run dev` — Start the local Vite development server.
- `npm run build` — Run TypeScript project type checking (`tsc -b`) and build the production bundle in `dist/`.
- `npm run lint` — Run ESLint across the repository.
- `npm run test` — Execute the Vitest unit and component test suite once.
- `npm run test:watch` — Run Vitest in watch mode during development.
- `npm run preview` — Serve the compiled `dist/` production bundle locally.

## Production Build & Deployment (Vercel)

```bash
npm install
npm run lint
npm run test
npm run build
npm run preview
```

A `vercel.json` configuration is included at the repository root with:

- Framework preset: `vite`
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- SPA rewrite fallback to `/index.html`

Deploy by pushing this repository to GitHub and importing it into Vercel (or running `vercel --prod` after signing in).

## Project Structure

```text
theme-switcher/
├── docs/
│   ├── screenshots/
│   ├── COMPONENT_API.md
│   ├── Creare Mind - Theme Switcher - G VIVEK VARMA.pptx
│   ├── IMPLEMENTATION.md
│   ├── REQUIREMENTS_CHECKLIST.md
│   └── TEST_REPORT.md
├── public/
│   └── creare-mind-logo.png
├── src/
│   ├── assets/
│   │   └── creare-mind-logo.png
│   ├── components/
│   │   ├── dashboard/
│   │   ├── layout/
│   │   ├── states/
│   │   └── theme/
│   ├── context/
│   ├── data/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── tests/
│   ├── types/
│   └── utils/
├── index.html
├── package.json
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

## Theme Management

1. Before React mounts, an inline script in `index.html` reads `crearemind-theme` from `localStorage` and sets `data-theme="light"` or `data-theme="dark"` on `<html>`.
2. `ThemeProvider` initializes from `readStoredTheme()`, repairs any unrecognized value back to `light`, and keeps all global theme controls synchronized through `useTheme()`.
3. `src/styles/themes.css` defines separate surface, text, border, shadow, focus ring, scrollbar and chart variables under `:root[data-theme="light"]` and `:root[data-theme="dark"]`.

## Component Usage

```tsx
import { ThemeProvider, ThemeSwitcher, useTheme } from './components/theme';

function Toolbar() {
  const { theme, setTheme } = useTheme();

  return (
    <ThemeSwitcher
      theme={theme}
      onThemeChange={setTheme}
      variant="segmented"
      ariaLabel="Workspace theme switcher"
    />
  );
}

export function App() {
  return (
    <ThemeProvider>
      <Toolbar />
    </ThemeProvider>
  );
}
```

See [docs/COMPONENT_API.md](./docs/COMPONENT_API.md) for the full prop reference and standalone usage without `ThemeProvider`.

## Mock Data and UI States

- **Dataset A (`src/data/internTasks.ts`):** Frontend Workspace — 8 fictional sprint tasks (4 Completed, 2 In Progress, 2 Pending) with expandable summary notes and interactive status filtering.
- **Dataset B (`src/data/projectData.ts`):** Project Portfolio — 6 fictional projects (3 Completed, 2 In Progress, 1 Pending).
- **Supported States:** Normal, Loading (`LoadingState`), Empty (`EmptyState`, including zero-match search queries), Error (`ErrorState` with retry recovery), and Invalid Input (`validateWorkspaceItems()` runtime sanitization).

## Testing

```bash
npm run test
```

Automated verification covers 25 tests across 4 files (`src/tests/themeStorage.test.ts`, `src/tests/ThemeSwitcher.test.tsx`, `src/tests/ThemeProvider.test.tsx`, and `src/tests/DashboardStates.test.tsx`), alongside headless Chromium production-preview checks across 11 viewport sizes (`320×568` to `1920×1080`, landscape mobile, and 200% zoom). Full details are recorded in [docs/TEST_REPORT.md](./docs/TEST_REPORT.md).

## Screenshots

Captured from the production preview build (`npm run preview`):

- [Desktop Dashboard — Light Mode (1440×900)](./docs/screenshots/01-dashboard-light.png)
- [Desktop Dashboard — Dark Mode (1440×900)](./docs/screenshots/02-dashboard-dark.png)
- [Appearance Settings Page](./docs/screenshots/03-appearance.png)
- [Standalone Component Demo](./docs/screenshots/04-component-demo-standalone.png)
- [Second Mock Dataset (Project Portfolio)](./docs/screenshots/05-component-demo-dataset-b.png)
- [Loading State](./docs/screenshots/06-loading-state.png)
- [Empty State](./docs/screenshots/07-empty-state.png)
- [Error State](./docs/screenshots/08-error-state.png)
- [Mobile Dashboard — Light Mode (381×498)](./docs/screenshots/09-mobile-light-381x498.png)
- [Mobile Dashboard — Dark Mode (381×498)](./docs/screenshots/10-mobile-dark-381x498.png)
- [Mobile Navigation Drawer (381×498)](./docs/screenshots/11-mobile-drawer.png)
- [Mobile Appearance Page (381×498)](./docs/screenshots/12-mobile-appearance.png)
- [Mobile Component Demo Page (381×498)](./docs/screenshots/13-mobile-component-demo.png)

## Known Limitations

- Theme preferences are stored locally in the user's browser (`localStorage`), so settings stay scoped to that browser profile rather than syncing across devices.
- Public deployment on Vercel awaits connecting the GitHub repository (`https://github.com/vivekvarma8/theme-switcher`) and verifying the live origin.

## Repository

- GitHub: [https://github.com/vivekvarma8/theme-switcher](https://github.com/vivekvarma8/theme-switcher)

## Author

G VIVEK VARMA

Frontend Development Intern
