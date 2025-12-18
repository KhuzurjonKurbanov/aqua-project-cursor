// Sample CRUD hooks
export {
  useGetAllSamples,
  useGetSampleById,
  useCreateSample,
  useUpdateSample,
  useDeleteSample,
  useInvalidateSamples,
  sampleKeys,
} from './useSample';

// Sample Projection hooks
export {
  useSampleProjectionSearch,
  useSampleProjectionSearchMutation,
  useInvalidateSampleProjection,
  sampleProjectionKeys,
} from './useSampleProjection';

// Re-export types for convenience
export type {
  Sample,
  SamplePage,
  SampleSampleTypeEnum,
  SampleSelectionPurposeEnum,
  SampleProjection,
  SampleProjectionSampleTypeEnum,
  SampleProjectionResearchStatusEnum,
  SampleProjectionSearchRequest,
  SampleProjectionSearchResponse,
} from '@/shared/api/openapi/models';
