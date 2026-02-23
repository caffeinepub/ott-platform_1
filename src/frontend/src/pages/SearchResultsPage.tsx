import { useSearch } from '@tanstack/react-router';
import { useSearchVideos } from '../hooks/useSearchVideos';
import VideoGrid from '../components/VideoGrid';
import { Skeleton } from '@/components/ui/skeleton';

export default function SearchResultsPage() {
  const search = useSearch({ from: '/search' });
  const searchTerm = (search as any)?.q || '';
  const { data: videos, isLoading } = useSearchVideos(searchTerm);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">
          Search Results
        </h1>
        {searchTerm && (
          <p className="text-muted-foreground text-lg">
            Found {videos?.length || 0} results for "{searchTerm}"
          </p>
        )}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="space-y-3">
              <Skeleton className="aspect-[2/3] rounded-xl" />
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </div>
      ) : !searchTerm ? (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">Enter a search term to find videos</p>
        </div>
      ) : (
        <VideoGrid videos={videos || []} />
      )}
    </div>
  );
}
