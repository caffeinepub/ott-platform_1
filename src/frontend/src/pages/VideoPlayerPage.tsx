import { useParams } from '@tanstack/react-router';
import { useGetVideoById } from '../hooks/useVideoById';
import { useGetRelatedVideos } from '../hooks/useRelatedVideos';
import VideoGrid from '../components/VideoGrid';
import WatchlistButton from '../components/WatchlistButton';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { Clock, Calendar } from 'lucide-react';

export default function VideoPlayerPage() {
  const { id } = useParams({ from: '/video/$id' });
  const { data: video, isLoading } = useGetVideoById(id);
  const { data: relatedVideos } = useGetRelatedVideos(video?.genre || '');

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <Skeleton className="aspect-video w-full rounded-xl mb-8" />
        <Skeleton className="h-8 w-3/4 mb-4" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-full mb-2" />
        <Skeleton className="h-4 w-2/3" />
      </div>
    );
  }

  if (!video) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground mb-4">Video not found</h1>
        <p className="text-muted-foreground">The video you're looking for doesn't exist.</p>
      </div>
    );
  }

  const videoUrl = video.videoUrl.getDirectURL();
  const duration = Number(video.duration);
  const year = Number(video.year);

  const formatDuration = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    if (hours > 0) {
      return `${hours}h ${minutes}m`;
    }
    return `${minutes}m`;
  };

  const filteredRelatedVideos = relatedVideos?.filter((v) => v.id !== video.id) || [];

  return (
    <div className="min-h-screen">
      <div className="bg-gradient-to-b from-card/50 to-background">
        <div className="container mx-auto px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="aspect-video w-full rounded-xl overflow-hidden bg-black shadow-2xl shadow-accent-vibrant/10 mb-8">
              <video
                src={videoUrl}
                controls
                className="w-full h-full"
                poster={video.thumbnailUrl}
              >
                Your browser does not support the video tag.
              </video>
            </div>

            <div className="space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                    {video.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-4">
                    <Badge variant="secondary" className="text-sm">
                      {video.genre}
                    </Badge>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{year}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatDuration(duration)}</span>
                    </div>
                  </div>
                </div>
                <WatchlistButton videoId={video.id} />
              </div>

              <p className="text-foreground/80 text-lg leading-relaxed">{video.description}</p>
            </div>
          </div>
        </div>
      </div>

      {filteredRelatedVideos.length > 0 && (
        <div className="container mx-auto px-4 py-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">More Like This</h2>
          <VideoGrid videos={filteredRelatedVideos} />
        </div>
      )}
    </div>
  );
}
