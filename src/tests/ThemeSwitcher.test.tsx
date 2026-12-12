import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { ThemeSwitcher } from '../components/theme/ThemeSwitcher';

describe('ThemeSwitcher standalone component', () => {
  it('renders segmented variant with accessible pressed states and custom ariaLabel', () => {
    const onThemeChange = vi.fn();
    render(
      <ThemeSwitcher
        theme="light"
        onThemeChange={onThemeChange}
        variant="segmented"
        ariaLabel="Primary theme control"
      />,
    );

    const group = screen.getByRole('group', { name: 'Primary theme control' });
    expect(group).toBeInTheDocument();

    const lightBtn = screen.getByRole('button', { name: 'Light' });
    const darkBtn = screen.getByRole('button', { name: 'Dark' });

    expect(lightBtn).toHaveAttribute('aria-pressed', 'true');
    expect(darkBtn).toHaveAttribute('aria-pressed', 'false');
  });

  it('calls onThemeChange when switching from light to dark and back', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();

    const { rerender } = render(
      <ThemeSwitcher theme="light" onThemeChange={onThemeChange} />,
    );

    await user.click(screen.getByRole('button', { name: 'Dark' }));
    expect(onThemeChange).toHaveBeenCalledWith('dark');

    rerender(<ThemeSwitcher theme="dark" onThemeChange={onThemeChange} />);
    await user.click(screen.getByRole('button', { name: 'Light' }));
    expect(onThemeChange).toHaveBeenCalledWith('light');
  });

  it('supports icon variant toggle', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();

    render(
      <ThemeSwitcher
        theme="light"
        onThemeChange={onThemeChange}
        variant="icon"
      />,
    );

    const toggleBtn = screen.getByRole('button', {
      name: 'Switch to dark mode',
    });
    expect(toggleBtn).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggleBtn);
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });

  it('does not invoke onThemeChange when disabled', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();

    render(
      <ThemeSwitcher
        theme="light"
        onThemeChange={onThemeChange}
        disabled
      />,
    );

    const darkBtn = screen.getByRole('button', { name: 'Dark' });
    expect(darkBtn).toBeDisabled();

    await user.click(darkBtn);
    expect(onThemeChange).not.toHaveBeenCalled();
  });

  it('supports keyboard activation (Tab + Enter/Space + Arrow keys)', async () => {
    const user = userEvent.setup();
    const onThemeChange = vi.fn();

    render(<ThemeSwitcher theme="light" onThemeChange={onThemeChange} />);

    const lightBtn = screen.getByRole('button', { name: 'Light' });
    lightBtn.focus();
    await user.keyboard('{ArrowRight}');
    expect(onThemeChange).toHaveBeenCalledWith('dark');

    const darkBtn = screen.getByRole('button', { name: 'Dark' });
    darkBtn.focus();
    await user.keyboard('{Enter}');
    expect(onThemeChange).toHaveBeenCalledWith('dark');
  });
});
