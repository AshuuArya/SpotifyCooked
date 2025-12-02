import React from 'react';
import { useGetMeQuery } from '@/services/spotifyApi';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton'; // Import Skeleton

const UserProfile = React.memo(() => {
  const { data: user, error, isLoading, refetch } = useGetMeQuery();

  if (isLoading) {
    return (
      <div className="flex items-center space-x-4">
        <Skeleton className="h-16 w-16 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
          <Skeleton className="h-4 w-[150px]" />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <p>Error loading profile: {error.data?.error?.message || 'Please try again.'}</p>
        <Button onClick={() => refetch()}>Retry</Button>
      </div>
    );
  }

  if (!user) {
    return <div>Could not find user profile.</div>;
  }

  return (
    <div className="flex items-center space-x-4">
      <img
        src={user.images?.[0]?.url || 'https://via.placeholder.com/150'}
        alt={user.display_name}
        className="h-16 w-16 rounded-full"
      />
      <div>
        <h2 className="text-xl font-bold">{user.display_name}</h2>
        <p className="text-sm text-muted-foreground">{user.email}</p>
        <p className="text-sm text-muted-foreground">{user.followers.total} Followers</p>
      </div>
    </div>
  );
});

export default UserProfile;
