import { useGetWatchlist } from '../hooks/useWatchlist';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import VideoGrid from '../components/VideoGrid';
import { Skeleton } from '@/components/ui/skeleton';
import { Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function WatchlistPage() {
  const { identity, login } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: watchlist, isLoading } = useGetWatchlist();

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-md mx-auto text-center space-y-6">
          <div className="w-20 h-20 mx-auto bg-gradient-to-br from-accent-vibrant to-accent-electric rounded-full flex items-center justify-center">
            <Heart className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-foreground">Sign in to view your watchlist</h1>
          <p className="text-muted-foreground">
            Save your favorite videos and access them anytime, anywhere.
          </p>
          <Button
            onClick={login}
            className="bg-gradient-to-r from-accent-vibrant to-accent-electric"
          >
            Sign In
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">My Watchlist</h1>
        <p className="text-muted-foreground text-lg">
          {watchlist?.length || 0} videos saved
        </p>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : watchlist && watchlist.length > 0 ? (
        <VideoGrid videos={watchlist} />
      ) : (
        <div className="text-center py-16">
          <div className="w-20 h-20 mx-auto bg-muted rounded-full flex items-center justify-center mb-4">
            <Heart className="w-10 h-10 text-muted-foreground" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Your watchlist is empty</h2>
          <p className="text-muted-foreground">
            Start adding videos to your watchlist to watch them later
          </p>
        </div>
      )}
    </div>
  );
}
