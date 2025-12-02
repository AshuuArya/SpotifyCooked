import React from 'react';
import { Button } from "@/components/ui/button";
import { redirectToSpotifyAuth } from '../services/auth.service';

const LoginPage = () => {
  const handleLogin = () => {
    redirectToSpotifyAuth();
  };

  return (
    <div className="container mx-auto flex h-screen flex-col items-center justify-center">
      <h1 className="text-4xl font-bold">Spotify Cooked</h1>
      <p className="mt-2 text-lg text-muted-foreground">Get ready to be roasted.</p>
      <Button onClick={handleLogin} className="mt-8">
        Login with Spotify
      </Button>
    </div>
  );
};

export default LoginPage;
