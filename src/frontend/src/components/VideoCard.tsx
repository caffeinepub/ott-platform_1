import { Link } from '@tanstack/react-router';
import { Clock, Calendar } from 'lucide-react';
import type { VideoContent } from '../backend';
import WatchlistButton from './WatchlistButton';
import { Badge } from '@/components/ui/badge';

interface VideoCardProps {
  video: VideoContent;
}

export default function VideoCard({ video }: VideoCardProps) {
  const thumbnailUrl = video.thumbnailUrl || '/assets/generated/movie-placeholder.dim_400x600.png';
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

  return (
    <div className="group relative">
      <Link
        to="/video/$id"
        params={{ id: video.id }}
        className="block relative overflow-hidden rounded-xl bg-card border border-border/40 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-accent-vibrant/20 hover:border-accent-vibrant/50"
      >
        <div className="aspect-[2/3] relative overflow-hidden bg-muted">
          <img
            src={thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
          <div className="flex items-center gap-2 text-xs text-white/90 mb-2">
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>{formatDuration(duration)}</span>
            </div>
            <div className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>{year}</span>
            </div>
          </div>
        </div>
      </Link>

      <div className="mt-3 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-foreground line-clamp-1 flex-1">{video.title}</h3>
          <WatchlistButton videoId={video.id} />
        </div>
        <Badge variant="secondary" className="text-xs">
          {video.genre}
        </Badge>
      </div>
    </div>
  );
}
