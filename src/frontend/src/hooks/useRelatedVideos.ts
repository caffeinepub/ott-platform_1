import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VideoContent } from '../backend';

export function useGetRelatedVideos(genre: string) {
  const { actor, isFetching } = useActor();

  return useQuery<VideoContent[]>({
    queryKey: ['videos', 'related', genre],
    queryFn: async () => {
      if (!actor || !genre) return [];
      return actor.getVideosByGenre(genre);
    },
    enabled: !!actor && !isFetching && !!genre,
  });
}
