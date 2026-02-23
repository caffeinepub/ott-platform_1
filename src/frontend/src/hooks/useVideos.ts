import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VideoContent } from '../backend';

export function useGetAllVideos() {
  const { actor, isFetching } = useActor();

  return useQuery<VideoContent[]>({
    queryKey: ['videos'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllVideos();
    },
    enabled: !!actor && !isFetching,
  });
}
