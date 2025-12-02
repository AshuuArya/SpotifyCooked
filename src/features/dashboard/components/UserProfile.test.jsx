import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import UserProfile from './UserProfile';
import { useGetMeQuery } from '@/services/spotifyApi';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';

// Mock the RTK Query hook
vi.mock('@/services/spotifyApi', () => ({
  useGetMeQuery: vi.fn(),
}));

// Create a mock store for the Provider
const mockStore = configureStore({
  reducer: {
    // Add any necessary reducers here if your component relies on them
  },
});

describe('UserProfile', () => {
  it('renders loading state initially', () => {
    useGetMeQuery.mockReturnValue({
      data: undefined,
      error: undefined,
      isLoading: true,
      refetch: vi.fn(),
    });

    render(
      <Provider store={mockStore}>
        <UserProfile />
      </Provider>
    );

    expect(screen.getByText('Loading your profile...')).toBeInTheDocument();
  });

  it('renders user data on successful fetch', async () => {
    const mockUser = {
      display_name: 'Test User',
      email: 'test@example.com',
      followers: { total: 100 },
      images: [{ url: 'http://example.com/test.jpg' }],
    };

    useGetMeQuery.mockReturnValue({
      data: mockUser,
      error: undefined,
      isLoading: false,
      refetch: vi.fn(),
    });

    render(
      <Provider store={mockStore}>
        <UserProfile />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Test User')).toBeInTheDocument();
      expect(screen.getByText('test@example.com')).toBeInTheDocument();
      expect(screen.getByText('100 Followers')).toBeInTheDocument();
      expect(screen.getByAltText('Test User')).toHaveAttribute('src', 'http://example.com/test.jpg');
    });
  });

  it('renders error state on failed fetch', async () => {
    useGetMeQuery.mockReturnValue({
      data: undefined,
      error: { data: { error: { message: 'Failed to fetch user' } } },
      isLoading: false,
      refetch: vi.fn(),
    });

    render(
      <Provider store={mockStore}>
        <UserProfile />
      </Provider>
    );

    await waitFor(() => {
      expect(screen.getByText('Error loading profile: Failed to fetch user')).toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Retry' })).toBeInTheDocument();
    });
  });
});
