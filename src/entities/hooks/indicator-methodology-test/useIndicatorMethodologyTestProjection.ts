import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { indicatorMethodologyTestProjectionApi } from '@/shared/api';
import type {
  IndicatorMethodologyTestProjectionSearchRequest,
  IndicatorMethodologyTestProjectionSearchResponse,
} from '@/shared/api/openapi/models';

// Query keys for cache management
export const indicatorMethodologyTestProjectionKeys = {
  all: ['indicatorMethodologyTestProjection'] as const,
  search: (params: IndicatorMethodologyTestProjectionSearchRequest[]) =>
    [...indicatorMethodologyTestProjectionKeys.all, 'search', params] as const,
};

interface UseIndicatorMethodologyTestProjectionSearchParams {
  searchRequests: IndicatorMethodologyTestProjectionSearchRequest[];
  enabled?: boolean;
}

/**
 * Hook to search for indicator methodology test projections
 */
export const useIndicatorMethodologyTestProjectionSearch = ({
  searchRequests,
  enabled = true,
}: UseIndicatorMethodologyTestProjectionSearchParams) => {
  return useQuery<IndicatorMethodologyTestProjectionSearchResponse[], Error>({
    queryKey: indicatorMethodologyTestProjectionKeys.search(searchRequests),
    queryFn: () =>
      indicatorMethodologyTestProjectionApi.batchIndicatorMethodologyTestProjectionSearch(
        {
          indicatorMethodologyTestProjectionSearchRequest: searchRequests,
        }
      ),
    enabled: enabled && searchRequests.length > 0,
  });
};

/**
 * Hook to mutate (search with dynamic params) indicator methodology test projections
 */
export const useIndicatorMethodologyTestProjectionSearchMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<
    IndicatorMethodologyTestProjectionSearchResponse[],
    Error,
    IndicatorMethodologyTestProjectionSearchRequest[]
  >({
    mutationFn: (searchRequests) =>
      indicatorMethodologyTestProjectionApi.batchIndicatorMethodologyTestProjectionSearch(
        {
          indicatorMethodologyTestProjectionSearchRequest: searchRequests,
        }
      ),
    onSuccess: (data, variables) => {
      // Update the cache with the new data
      queryClient.setQueryData(
        indicatorMethodologyTestProjectionKeys.search(variables),
        data
      );
    },
  });
};

/**
 * Hook to invalidate indicator methodology test projection cache
 */
export const useInvalidateIndicatorMethodologyTestProjection = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({
      queryKey: indicatorMethodologyTestProjectionKeys.all,
    });
  };
};
