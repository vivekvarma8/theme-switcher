import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { App } from '../App';
import { THEME_STORAGE_KEY } from '../types/theme';
import { validateWorkspaceItems } from '../utils/validation';

describe('Dashboard datasets, interactive filters, UI states, and runtime validation', () => {
  it('renders developer greeting, filters tasks via interactive stats cards, expands task details, and handles search empty state', async () => {
    const user = userEvent.setup();
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Welcome, G VIVEK VARMA' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Refine dashboard navigation')).toBeInTheDocument();
    expect(screen.getByText('Customer Support Portal')).toBeInTheDocument();

    // Filter tasks to Pending by clicking the Pending StatsCard
    await user.click(screen.getByRole('button', { name: /Filter by Pending/i }));
    expect(screen.getByText('Optimize image assets')).toBeInTheDocument();
    expect(
      screen.queryByText('Refine dashboard navigation'),
    ).not.toBeInTheDocument();

    // Expand a task row to view additional summary details
    const taskToggle = screen.getByRole('button', {
      name: /Optimize image assets/i,
    });
    expect(taskToggle).toHaveAttribute('aria-expanded', 'false');
    await user.click(taskToggle);
    expect(taskToggle).toHaveAttribute('aria-expanded', 'true');
    expect(
      screen.getByText(/Scheduled audit for vector sizing/i),
    ).toBeInTheDocument();

    // Clear active status filter
    await user.click(screen.getByRole('button', { name: /Pending: Clear/i }));
    expect(screen.getByText('Refine dashboard navigation')).toBeInTheDocument();

    // Search empty state and recovery
    const searchBox = screen.getByRole('searchbox', {
      name: 'Search tasks or projects',
    });
    await user.type(searchBox, 'nonexistent-query-xyz');

    expect(
      screen.getByRole('heading', { name: 'No tasks available' }),
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(screen.getByText('Refine dashboard navigation')).toBeInTheDocument();
  });

  it('isolates standalone ThemeSwitcher instance from global theme and supports both datasets and all UI states', async () => {
    const user = userEvent.setup();
    render(<App />);

    const nav = screen.getByRole('navigation', { name: 'Workspace pages' });
    await user.click(
      within(nav).getByRole('button', { name: 'Component Demo' }),
    );

    // Wait for Dataset A (Frontend Workspace)
    await waitFor(() => {
      expect(
        screen.getByText('Refine dashboard navigation'),
      ).toBeInTheDocument();
    });

    // Standalone ThemeSwitcher must update isolated preview without modifying global theme
    const standaloneGroup = screen.getByRole('group', {
      name: 'Standalone component theme switcher',
    });
    await user.click(
      within(standaloneGroup).getByRole('button', { name: 'Dark' }),
    );

    expect(screen.getByTestId('isolated-preview-panel')).toHaveAttribute(
      'data-preview-theme',
      'dark',
    );
    expect(document.documentElement.dataset.theme).toBe('light');
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBeNull();

    // Standalone preview interactive pin button works
    const pinBtn = screen.getByRole('button', { name: 'Pin card' });
    await user.click(pinBtn);
    expect(screen.getByRole('button', { name: 'Pinned' })).toHaveAttribute(
      'aria-pressed',
      'true',
    );

    // Switch to Dataset B (Project Portfolio)
    await user.click(
      screen.getByRole('button', { name: 'Project Portfolio' }),
    );
    await waitFor(() => {
      expect(
        screen.getByText('Customer Support Portal'),
      ).toBeInTheDocument();
    });

    // Loading state
    await user.click(screen.getByRole('button', { name: 'Loading' }));
    expect(
      screen.getByText(/Loading Project Portfolio/i),
    ).toBeInTheDocument();

    // Empty state
    await user.click(screen.getByRole('button', { name: 'Empty' }));
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'No items available' }),
      ).toBeInTheDocument();
    });

    // Error state & Retry recovery
    await user.click(screen.getByRole('button', { name: 'Error' }));
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Something went wrong' }),
      ).toBeInTheDocument();
    });

    await user.click(screen.getByRole('button', { name: 'Retry loading' }));
    await waitFor(() => {
      expect(
        screen.getByText('Customer Support Portal'),
      ).toBeInTheDocument();
    });

    // Invalid Input state
    await user.click(screen.getByRole('button', { name: 'Invalid Input' }));
    await waitFor(() => {
      expect(
        screen.getByText(/Runtime validation handled/i),
      ).toBeInTheDocument();
    });
    expect(screen.getByText('Sanitized sprint record')).toBeInTheDocument();
  });

  it('safely validates malformed non-array and out-of-range mock inputs', () => {
    const nonArrayResult = validateWorkspaceItems('not-an-array');
    expect(nonArrayResult.isFatalInvalid).toBe(true);
    expect(nonArrayResult.validItems).toEqual([]);

    const mixedResult = validateWorkspaceItems([
      {
        id: 'X-1',
        title: 'Clamped',
        status: 'bogus',
        progress: 999,
      },
      { id: '', title: 'Missing ID' },
    ]);

    expect(mixedResult.wasSanitized).toBe(true);
    expect(mixedResult.validItems).toHaveLength(1);
    expect(mixedResult.validItems[0]?.progress).toBe(100);
    expect(mixedResult.validItems[0]?.status).toBe('pending');
  });
});
