import React, { useState } from 'react';
import { useGetTopTracksQuery, useGetTopArtistsQuery, useGetUserPlaylistsQuery } from '@/services/spotifyApi';
import { generateRoast } from '@/services/geminiApi';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ReactMarkdown from 'react-markdown';

const RoastPage = () => {
  const [intensity, setIntensity] = useState('medium');
  const [roast, setRoast] = useState('');
  const [isLoadingRoast, setIsLoadingRoast] = useState(false);

  // Fetch all data needed for the roast
  const { data: topTracks, isLoading: isLoadingTracks } = useGetTopTracksQuery({ time_range: 'medium_term', limit: 20 });
  const { data: topArtists, isLoading: isLoadingArtists } = useGetTopArtistsQuery({ time_range: 'medium_term', limit: 20 });
  const { data: playlists, isLoading: isLoadingPlaylists } = useGetUserPlaylistsQuery({ limit: 20 });

  const handleRoast = async () => {
    setIsLoadingRoast(true);
    setRoast('');
    try {
      const spotifyData = { topTracks, topArtists, playlists };
      const result = await generateRoast(intensity, spotifyData);
      setRoast(result);
    } catch (error) {
      setRoast("Sorry, I'm feeling a bit off-key right now. Couldn't generate your roast.");
    } finally {
      setIsLoadingRoast(false);
    }
  };

  const isDataLoading = isLoadingTracks || isLoadingArtists || isLoadingPlaylists;

  return (
    <div className="container mx-auto p-8">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">The Roast Chamber</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Think your music taste is flawless? Let's see what our AI critic has to say.
        </p>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <Select value={intensity} onValueChange={setIntensity}>
          <SelectTrigger className="w-full md:w-[180px]">
            <SelectValue placeholder="Select intensity" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="mild">Mild Roast</SelectItem>
            <SelectItem value="medium">Medium Roast</SelectItem>
            <SelectItem value="hard">Hard Roast</SelectItem>
            <SelectItem value="applause">Applause Mode</SelectItem>
            <SelectItem value="awards">Playlist Awards</SelectItem>
          </SelectContent>
        </Select>

        <Button onClick={handleRoast} disabled={isDataLoading || isLoadingRoast}>
          {isDataLoading ? 'Loading your data...' : isLoadingRoast ? 'Generating Roast...' : `Roast Me (${intensity})`}
        </Button>
      </div>

      {(isLoadingRoast || roast) && (
        <Card>
          <CardHeader>
            <CardTitle>The Verdict</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoadingRoast ? (
              <p>Thinking of something witty...</p>
            ) : (
              <ReactMarkdown className="prose dark:prose-invert max-w-none">
                {roast}
              </ReactMarkdown>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default RoastPage;
