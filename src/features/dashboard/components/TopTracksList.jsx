import React, { useState } from 'react';
import { useGetTopTracksQuery } from '@/services/spotifyApi';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const TopTracksList = React.memo(() => {
  const [timeRange, setTimeRange] = useState('medium_term');
  const { data, error, isLoading } = useGetTopTracksQuery({ time_range: timeRange, limit: 10 });

  const renderContent = () => {
    if (isLoading) {
      return (
        <ul className="space-y-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <li key={i} className="flex items-center space-x-4 p-2 rounded-md">
              <Skeleton className="w-10 h-10 rounded-full" />
              <Skeleton className="w-16 h-16 rounded-md" />
              <div className="flex-grow space-y-2">
                <Skeleton className="h-4 w-4/5" />
                <Skeleton className="h-4 w-3/5" />
              </div>
              <Skeleton className="h-4 w-12" />
            </li>
          ))}
        </ul>
      );
    }
    if (error) return <div>Error loading tracks. Please try again.</div>;
    if (!data || data.items.length === 0) return <div>No top tracks found.</div>;

    return (
      <ul className="space-y-4">
        {data.items.map((track, index) => (
          <li key={track.id} className="flex items-center space-x-4 p-2 rounded-md hover:bg-muted">
            <div className="flex-shrink-0 w-10 text-center font-bold text-muted-foreground">{index + 1}</div>
            <img 
              src={track.album.images?.[2]?.url || track.album.images?.[0]?.url} 
              alt={track.name} 
              className="w-16 h-16 object-cover"
            />
            <div className="flex-grow">
              <p className="font-semibold">{track.name}</p>
              <p className="text-sm text-muted-foreground">{track.artists.map(a => a.name).join(', ')}</p>
            </div>
            <div className="text-sm text-muted-foreground">
              {Math.floor(track.duration_ms / 60000)}:{( (track.duration_ms % 60000) / 1000).toFixed(0).padStart(2, '0')}
            </div>
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Top Tracks</h2>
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

export default TopTracksList;
