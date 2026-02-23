import { useParams } from '@tanstack/react-router';
import { useGetVideosByGenre } from '../hooks/useVideosByGenre';
import VideoGrid from '../components/VideoGrid';
import GenreFilter from '../components/GenreFilter';
import { useGetAllVideos } from '../hooks/useVideos';
import { Skeleton } from '@/components/ui/skeleton';

export default function CategoryPage() {
  const { genre } = useParams({ from: '/category/$genre' });
  const { data: videos, isLoading } = useGetVideosByGenre(genre);
  const { data: allVideos } = useGetAllVideos();

  const genres = allVideos
    ? Array.from(new Set(allVideos.map((v) => v.genre))).sort()
    : [];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-6">{genre}</h1>
        <GenreFilter genres={genres} selectedGenre={genre} />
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
      ) : (
        <VideoGrid videos={videos || []} />
      )}
    </div>
  );
}
