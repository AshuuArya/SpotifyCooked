import React, { useState } from 'react';
import { useGetTopArtistsQuery } from '@/services/spotifyApi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';

const TopArtistsChart = () => {
  const [timeRange, setTimeRange] = useState('medium_term');
  const { data, error, isLoading } = useGetTopArtistsQuery({ time_range: timeRange, limit: 10 });

  const chartData = data?.items.map(artist => ({
    name: artist.name,
    popularity: artist.popularity,
    followers: artist.followers.total,
  }));

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col space-y-4">
          <Skeleton className="h-[400px] w-full" />
        </div>
      );
    }
    if (error) return <div>Error loading data for chart.</div>;
    if (!chartData) return <div>Not enough data to display chart.</div>;

    return (
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={chartData}
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} interval={0} />
          <YAxis />
          <Tooltip 
            cursor={{fill: 'rgba(12, 12, 12, 0.5)'}}
            contentStyle={{backgroundColor: 'hsl(var(--background))', border: '1px solid hsl(var(--border))'}} 
          />
          <Legend />
          <Bar dataKey="popularity" fill="#8884d8" />
        </BarChart>
      </ResponsiveContainer>
    );
  };
  
  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">Top Artists Popularity</h2>
        <div className="flex space-x-2">
          <Button variant={timeRange === 'short_term' ? 'default' : 'outline'} onClick={() => setTimeRange('short_term')}>4 Weeks</Button>
          <Button variant={timeRange === 'medium_term' ? 'default' : 'outline'} onClick={() => setTimeRange('medium_term')}>6 Months</Button>
          <Button variant={timeRange === 'long_term' ? 'default' : 'outline'} onClick={() => setTimeRange('long_term')}>All Time</Button>
        </div>
      </div>
      {renderContent()}
    </section>
  );
};

export default TopArtistsChart;
