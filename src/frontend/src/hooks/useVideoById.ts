import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { VideoContent } from '../backend';

export function useGetVideoById(id: string) {
  const { actor, isFetching } = useActor();

  return useQuery<VideoContent | null>({
    queryKey: ['video', id],
    queryFn: async () => {
      if (!actor) return null;
      const videos = await actor.getAllVideos();
      return videos.find((v) => v.id === id) || null;
    },
    enabled: !!actor && !isFetching && !!id,
  });
}
