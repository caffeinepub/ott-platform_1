import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VideoContent } from '../backend';

export function useGetVideosByGenre(genre: string) {
  const { actor, isFetching } = useActor();

  return useQuery<VideoContent[]>({
    queryKey: ['videos', 'genre', genre],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getVideosByGenre(genre);
    },
    enabled: !!actor && !isFetching && !!genre,
  });
}
