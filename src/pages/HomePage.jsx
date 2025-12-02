import UserProfile from '@/features/dashboard/components/UserProfile';
import TopArtistsGrid from '@/features/dashboard/components/TopArtistsGrid';
import TopTracksList from '@/features/dashboard/components/TopTracksList';
import PlaylistsList from '@/features/dashboard/components/PlaylistsList';
import TopArtistsChart from '@/features/dashboard/components/TopArtistsChart';

const HomePage = () => {
  return (
    <div className="container mx-auto p-8">
      <header className="mb-8">
        <UserProfile />
      </header>
      
      <div className="space-y-12">
        <TopArtistsChart />
        <TopArtistsGrid />
        <TopTracksList />
        <PlaylistsList />
      </div>

      {/* Other dashboard sections will go here */}
    </div>
  );
};

export default HomePage;
