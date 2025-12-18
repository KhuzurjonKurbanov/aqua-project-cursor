import type { SampleProjection } from '@/shared/api/openapi/models';
import { SampleAccessorKeys, SampleTableEntry, ResearchStatus } from '../types/sample';

/**
 * Maps a single SampleProjection to SampleTableEntry
 */
export const mapSampleProjectionToTableEntry = (
  sample: SampleProjection
): SampleTableEntry => {
  return {
    [SampleAccessorKeys.id]: sample.sample_id ?? '',
    [SampleAccessorKeys.code]: sample.sample_code ?? '',
    [SampleAccessorKeys.name]: sample.sample_type,
    [SampleAccessorKeys.deliveredDate]: sample.sample_delivery_date,
    [SampleAccessorKeys.contract]: sample.contract_number,
    [SampleAccessorKeys.research]: sample.research_name,
    [SampleAccessorKeys.status]: sample.research_status as ResearchStatus | undefined,
    [SampleAccessorKeys.researchStart]: sample.research_start_date,
    [SampleAccessorKeys.researchEnd]: sample.research_end_date,
  };
};

/**
 * Maps an array of SampleProjection to SampleTableEntry[]
 */
export const mapSampleProjectionsToTableEntries = (
  samples: SampleProjection[]
): SampleTableEntry[] => {
  return samples.map(mapSampleProjectionToTableEntry);
};
