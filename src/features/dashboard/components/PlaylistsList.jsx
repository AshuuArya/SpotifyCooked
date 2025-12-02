import React from 'react';
import { useGetUserPlaylistsQuery } from '@/services/spotifyApi';
import { Skeleton } from '@/components/ui/skeleton';

const PlaylistsList = React.memo(() => {
  const { data, error, isLoading } = useGetUserPlaylistsQuery({ limit: 50 });

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="group relative">
              <Skeleton className="w-full h-auto aspect-square rounded-md" />
              <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-2 text-white">
                <Skeleton className="h-4 w-3/4 mb-1" />
                <Skeleton className="h-3 w-1/2" />
              </div>
            </div>
          ))}
        </div>
      );
    }
    if (error) return <div>Error loading playlists.</div>;
    if (!data || data.items.length === 0) return <div>No playlists found.</div>;

    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {data.items.map((playlist) => (
          <div key={playlist.id} className="group relative">
            <img 
              src={playlist.images?.[0]?.url} 
              alt={playlist.name} 
              className="w-full h-auto aspect-square object-cover rounded-md"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 p-2 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <p className="font-semibold truncate">{playlist.name}</p>
              <p className="text-xs text-gray-300">{playlist.tracks.total} tracks</p>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section>
      <h2 className="text-2xl font-bold mb-4">Your Playlists</h2>
      {renderContent()}
    </section>
  );
});

export default PlaylistsList;
