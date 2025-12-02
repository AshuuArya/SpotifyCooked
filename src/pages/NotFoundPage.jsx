import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const NotFoundPage = () => {
  return (
    <div className="container mx-auto flex h-screen flex-col items-center justify-center text-center">
      <h1 className="text-9xl font-bold text-primary">404</h1>
      <p className="mt-4 text-3xl font-semibold">Page Not Found</p>
      <p className="mt-2 text-lg text-muted-foreground">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link to="/dashboard">
        <Button className="mt-8">Go to Dashboard</Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
