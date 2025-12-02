import React, { useState } from 'react';
import { useGetTopArtistsQuery } from '@/services/spotifyApi';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const TopArtistsGrid = React.memo(() => {
  const [timeRange, setTimeRange] = useState('medium_term');
  const { data, error, isLoading, refetch } = useGetTopArtistsQuery({ time_range: timeRange, limit: 10 });

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {Array.from({ length: 10 }).map((_, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <Skeleton className="w-32 h-32 rounded-full mb-2" />
              <Skeleton className="h-4 w-24" />
            </div>
          ))}
        </div>
      );
    }
    if (error) return <div>Error loading artists. Please try again.</div>;
    if (!data || data.items.length === 0) return <div>No top artists found.</div>;

    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {data.items.map((artist) => (
          <div key={artist.id} className="flex flex-col items-center text-center">
            <img 
              src={artist.images?.[0]?.url} 
              alt={artist.name} 
              className="w-32 h-32 rounded-full object-cover mb-2"
            />
            <p className="font-semibold">{artist.name}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Top Artists</h2>
        <div className="flex space-x-2">
          <Button variant={timeRange === 'short_term' ? 'default' : 'outline'} onClick={() => setTimeRange('short_term')}>4 Weeks</Button>
          <Button variant={timeRange === 'medium_term' ? 'default' : 'outline'} onClick={() => setTimeRange('medium_term')}>6 Months</Button>
          <Button variant={timeRange === 'long_term' ? 'default' : 'outline'} onClick={() => setTimeRange('long_term')}>All Time</Button>
        </div>
      </div>
      {renderContent()}
    </section>
  );
});

export default TopArtistsGrid;
