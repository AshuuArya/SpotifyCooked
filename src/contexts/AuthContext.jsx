import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';
import { refreshAccessToken } from '../features/auth/services/auth.service';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState(localStorage.getItem('access_token'));
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem('refresh_token'));
  const [expiresIn, setExpiresIn] = useState(localStorage.getItem('expires_in'));
  const [isAuthenticated, setIsAuthenticated] = useState(!!accessToken);

  // Function to update authentication state
  const updateAuthTokens = useCallback((newAccessToken, newRefreshToken, newExpiresIn) => {
    setAccessToken(newAccessToken);
    setRefreshToken(newRefreshToken);
    setExpiresIn(newExpiresIn);

    localStorage.setItem('access_token', newAccessToken);
    if (newRefreshToken) localStorage.setItem('refresh_token', newRefreshToken);
    localStorage.setItem('expires_in', newExpiresIn);

    setIsAuthenticated(!!newAccessToken);
  }, []);

  // Logout function
  const logout = useCallback(() => {
    setAccessToken(null);
    setRefreshToken(null);
    setExpiresIn(null);
    setIsAuthenticated(false);
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('expires_in');
  }, []);

  // Effect to check token validity and refresh
  useEffect(() => {
    let refreshTimer;

    const checkTokenAndRefresh = async () => {
      if (accessToken && expiresIn) {
        const now = Date.now();
        const expiry = parseInt(expiresIn, 10);

        if (now >= expiry) {
          // Token expired, try to refresh
          console.log('Access token expired, attempting refresh...');
          try {
            const newAccessToken = await refreshAccessToken();
            // expiresIn is updated by refreshAccessToken in auth.service.js
            updateAuthTokens(newAccessToken, refreshToken, localStorage.getItem('expires_in'));
          } catch (error) {
            console.error('Failed to refresh token:', error);
            logout(); // Force logout on refresh failure
          }
        } else {
          // Token still valid, schedule refresh before it expires
          const timeUntilExpiry = expiry - now;
          // Refresh 5 minutes before actual expiry
          const refreshWindow = 5 * 60 * 1000;
          if (timeUntilExpiry > refreshWindow) {
            refreshTimer = setTimeout(checkTokenAndRefresh, timeUntilExpiry - refreshWindow);
          } else {
            // If expiry is soon, refresh immediately
            refreshTimer = setTimeout(checkTokenAndRefresh, 1000); // Check again in 1 second
          }
        }
      } else if (refreshToken) {
        // If access token is missing but refresh token exists, try to refresh
        console.log('Access token missing but refresh token found, attempting refresh...');
        try {
          const newAccessToken = await refreshAccessToken();
          updateAuthTokens(newAccessToken, refreshToken, localStorage.getItem('expires_in'));
        } catch (error) {
          console.error('Failed to refresh token on initial load:', error);
          logout();
        }
      } else {
        setIsAuthenticated(false); // No tokens, not authenticated
      }
    };

    checkTokenAndRefresh();

    return () => {
      if (refreshTimer) clearTimeout(refreshTimer);
    };
  }, [accessToken, refreshToken, expiresIn, logout, updateAuthTokens]);

  const authContextValue = {
    isAuthenticated,
    accessToken,
    refreshToken,
    updateAuthTokens,
    logout,
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
