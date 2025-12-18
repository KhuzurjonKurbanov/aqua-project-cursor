import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sampleProjectionApi } from '@/shared/api';
import type {
  SampleProjectionSearchRequest,
  SampleProjectionSearchResponse,
} from '@/shared/api/openapi/models';

// Query keys for cache management
export const sampleProjectionKeys = {
  all: ['sampleProjection'] as const,
  search: (params: SampleProjectionSearchRequest[]) =>
    [...sampleProjectionKeys.all, 'search', params] as const,
};

interface UseSampleProjectionSearchParams {
  searchRequests: SampleProjectionSearchRequest[];
  enabled?: boolean;
}

/**
 * Hook to search for sample projections
 */
export const useSampleProjectionSearch = ({
  searchRequests,
  enabled = true,
}: UseSampleProjectionSearchParams) => {
  return useQuery<SampleProjectionSearchResponse[], Error>({
    queryKey: sampleProjectionKeys.search(searchRequests),
    queryFn: () =>
      sampleProjectionApi.batchSampleProjectionSearch({
        sampleProjectionSearchRequest: searchRequests,
      }),
    enabled: enabled && searchRequests.length > 0,
  });
};

/**
 * Hook to mutate (search with dynamic params) sample projections
 */
export const useSampleProjectionSearchMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<
    SampleProjectionSearchResponse[],
    Error,
    SampleProjectionSearchRequest[]
  >({
    mutationFn: (searchRequests) =>
      sampleProjectionApi.batchSampleProjectionSearch({
        sampleProjectionSearchRequest: searchRequests,
      }),
    onSuccess: (data, variables) => {
      // Update the cache with the new data
      queryClient.setQueryData(
        sampleProjectionKeys.search(variables),
        data
      );
    },
  });
};

/**
 * Hook to invalidate sample projection cache
 */
export const useInvalidateSampleProjection = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({
      queryKey: sampleProjectionKeys.all,
    });
  };
};
