import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VideoContent } from '../backend';

export function useSearchVideos(searchTerm: string) {
  const { actor, isFetching } = useActor();

  return useQuery<VideoContent[]>({
    queryKey: ['videos', 'search', searchTerm],
    queryFn: async () => {
      if (!actor || !searchTerm.trim()) return [];
      return actor.searchVideos(searchTerm);
    },
    enabled: !!actor && !isFetching && !!searchTerm.trim(),
  });
}
