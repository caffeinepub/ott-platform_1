import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetWatchlist, useAddToWatchlist, useRemoveFromWatchlist } from '../hooks/useWatchlist';
import { Button } from '@/components/ui/button';
import { Heart, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface WatchlistButtonProps {
  videoId: string;
}

export default function WatchlistButton({ videoId }: WatchlistButtonProps) {
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: watchlist } = useGetWatchlist();
  const addToWatchlist = useAddToWatchlist();
  const removeFromWatchlist = useRemoveFromWatchlist();

  if (!isAuthenticated) {
    return null;
  }

  const isInWatchlist = watchlist?.some((video) => video.id === videoId) || false;
  const isLoading = addToWatchlist.isPending || removeFromWatchlist.isPending;

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    try {
      if (isInWatchlist) {
        await removeFromWatchlist.mutateAsync(videoId);
        toast.success('Removed from watchlist');
      } else {
        await addToWatchlist.mutateAsync(videoId);
        toast.success('Added to watchlist');
      }
    } catch (error) {
      toast.error('Failed to update watchlist');
    }
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleToggle}
      disabled={isLoading}
      className={`h-8 w-8 ${isInWatchlist ? 'text-red-500 hover:text-red-600' : 'text-muted-foreground hover:text-foreground'}`}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Heart className={`w-4 h-4 ${isInWatchlist ? 'fill-current' : ''}`} />
      )}
    </Button>
  );
}
