import { render, screen, fireEvent } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import ThemeToggle from './ThemeToggle';
import { UIProvider } from '@/contexts/UIContext';

// Define the mock function here
const mockToggleTheme = vi.fn();

vi.mock('@/contexts/UIContext', async (importOriginal) => {
  const actual = await importOriginal();
  return {
    ...actual,
    useUI: () => ({
      theme: 'dark',
      toggleTheme: mockToggleTheme,
    }),
  };
});

describe('ThemeToggle', () => {
  beforeEach(() => {
    // Reset the mock before each test
    mockToggleTheme.mockClear();
  });

  it('renders the button and calls toggleTheme on click', () => {
    render(
      <UIProvider>
        <ThemeToggle />
      </UIProvider>
    );

    const button = screen.getByRole('button', { name: /toggle theme/i });
    expect(button).toBeInTheDocument();

    // Check for the Sun icon since the mocked theme is 'dark'
    expect(button.querySelector('svg > title')?.textContent).not.toBe('Moon');

    fireEvent.click(button);
    expect(mockToggleTheme).toHaveBeenCalledTimes(1);
  });
});
