import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { sampleApi } from '@/shared/api';
import type { Sample, SamplePage } from '@/shared/api/openapi/models';

// Query keys for cache management
export const sampleKeys = {
  all: ['sample'] as const,
  lists: () => [...sampleKeys.all, 'list'] as const,
  list: (pageIndex: number, pageSize?: number) =>
    [...sampleKeys.lists(), { pageIndex, pageSize }] as const,
  details: () => [...sampleKeys.all, 'detail'] as const,
  detail: (id: string) => [...sampleKeys.details(), id] as const,
};

interface UseGetAllSamplesParams {
  pageIndex: number;
  pageSize?: number;
  enabled?: boolean;
}

/**
 * Hook to get all samples with pagination
 */
export const useGetAllSamples = ({
  pageIndex,
  pageSize,
  enabled = true,
}: UseGetAllSamplesParams) => {
  return useQuery<SamplePage, Error>({
    queryKey: sampleKeys.list(pageIndex, pageSize),
    queryFn: () => sampleApi.getAllSamples({ pageIndex, pageSize }),
    enabled,
  });
};

interface UseGetSampleByIdParams {
  id: string;
  enabled?: boolean;
}

/**
 * Hook to get a sample by ID
 */
export const useGetSampleById = ({
  id,
  enabled = true,
}: UseGetSampleByIdParams) => {
  return useQuery<Sample, Error>({
    queryKey: sampleKeys.detail(id),
    queryFn: () => sampleApi.getSampleById({ id }),
    enabled: enabled && !!id,
  });
};

/**
 * Hook to create a new sample
 */
export const useCreateSample = () => {
  const queryClient = useQueryClient();

  return useMutation<Sample, Error, Sample>({
    mutationFn: (sample) => sampleApi.createSample({ sample }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: sampleKeys.lists() });
    },
  });
};

/**
 * Hook to update an existing sample
 */
export const useUpdateSample = () => {
  const queryClient = useQueryClient();

  return useMutation<Sample, Error, Sample>({
    mutationFn: (sample) => sampleApi.updateSample({ sample }),
    onSuccess: (data) => {
      // Update the specific sample in cache
      if (data.id) {
        queryClient.setQueryData(sampleKeys.detail(data.id), data);
      }
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: sampleKeys.lists() });
    },
  });
};

/**
 * Hook to delete a sample by ID
 */
export const useDeleteSample = () => {
  const queryClient = useQueryClient();

  return useMutation<void, Error, string>({
    mutationFn: (id) => sampleApi.removeSampleById({ id }),
    onSuccess: (_, id) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: sampleKeys.detail(id) });
      // Invalidate lists to refetch
      queryClient.invalidateQueries({ queryKey: sampleKeys.lists() });
    },
  });
};

/**
 * Hook to invalidate all sample caches
 */
export const useInvalidateSamples = () => {
  const queryClient = useQueryClient();

  return () => {
    queryClient.invalidateQueries({ queryKey: sampleKeys.all });
  };
};
