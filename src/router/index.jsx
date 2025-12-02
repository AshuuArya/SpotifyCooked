import React, { lazy, Suspense } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';
import App from '../App';
import LoginPage from '../features/auth/pages/LoginPage';
import AuthCallbackPage from '../features/auth/pages/AuthCallbackPage';
import AuthGuard from './AuthGuard';
import { useAuth } from '../contexts/AuthContext';
import NotFoundPage from '../pages/NotFoundPage'; // Import NotFoundPage

// Lazy-loaded components
const HomePage = lazy(() => import('../pages/HomePage'));
const RoastPage = lazy(() => import('../features/roast/pages/RoastPage'));

const RedirectToAuthOrDashboard = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />;
};

const LoadingFallback = () => (
  <div className="container mx-auto flex h-screen items-center justify-center">
    <p>Loading...</p>
  </div>
);

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <RedirectToAuthOrDashboard />,
      },
      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'auth/callback',
        element: <AuthCallbackPage />,
      },
      {
        path: 'dashboard',
        element: (
          <AuthGuard>
            <Suspense fallback={<LoadingFallback />}>
              <HomePage />
            </Suspense>
          </AuthGuard>
        ),
      },
      {
        path: 'roast',
        element: (
          <AuthGuard>
            <Suspense fallback={<LoadingFallback />}>
              <RoastPage />
            </Suspense>
          </AuthGuard>
        ),
      },
      {
        path: '*', // Catch-all route for 404
        element: <NotFoundPage />,
      },
      // Add other routes here
    ],
  },
]);

export default router;

