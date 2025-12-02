import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { exchangeCodeForTokens } from '../services/auth.service';

const AuthCallbackPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const code = params.get('code');

    if (code) {
      exchangeCodeForTokens(code)
        .then(() => {
          // Redirect to home or dashboard after successful login
          navigate('/');
        })
        .catch((error) => {
          console.error('Error exchanging code for tokens:', error);
          // Redirect to login with an error message
          navigate('/login?error=auth_failed');
        });
    } else {
      // No code found, redirect to login page
      navigate('/login?error=no_code');
    }
  }, [navigate]);

  return (
    <div className="container mx-auto flex h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">Authenticating...</h1>
      <p className="mt-2 text-lg text-muted-foreground">Please wait while we log you in.</p>
    </div>
  );
};

export default AuthCallbackPage;
