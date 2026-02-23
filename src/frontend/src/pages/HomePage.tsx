import { useGetAllVideos } from '../hooks/useVideos';
import VideoGrid from '../components/VideoGrid';
import GenreFilter from '../components/GenreFilter';
import { Skeleton } from '@/components/ui/skeleton';

export default function HomePage() {
  const { data: videos, isLoading } = useGetAllVideos();

  const genres = videos
    ? Array.from(new Set(videos.map((v) => v.genre))).sort()
    : [];

  return (
    <div className="min-h-screen">
      <div
        className="relative h-[600px] bg-cover bg-center"
        style={{ backgroundImage: 'url(/assets/generated/hero-banner.dim_1920x600.png)' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center space-y-6 px-4">
            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-accent-vibrant via-accent-electric to-accent-vibrant bg-clip-text text-transparent">
              Unlimited Entertainment
            </h1>
            <p className="text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto">
              Stream thousands of movies and shows anytime, anywhere
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-8">
          {isLoading ? (
            <div className="flex gap-2">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-10 w-24" />
              ))}
            </div>
          ) : (
            <GenreFilter genres={genres} />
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
        ) : (
          <VideoGrid videos={videos || []} />
        )}
      </div>
    </div>
  );
}
