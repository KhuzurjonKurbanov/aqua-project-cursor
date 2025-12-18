/**
 * Accessor keys for Sample table columns
 */
export enum SampleAccessorKeys {
  id = 'sample_id',
  code = 'sample_code',
  name = 'name',
  selectionDate = 'sample_selection_date',
  deliveredDate = 'sample_delivery_date',
  contract = 'contract_number',
  research = 'research',
  status = 'status',
  researchStart = 'research_start_date',
  researchEnd = 'research_end_date',
  regulatory = 'selection_regulatory_documentation',
}

/**
 * Research status enum (matches API)
 */
export enum ResearchStatus {
  InProgress = 'В процессе',
  Finished = 'Завершено',
  Planned = 'Запланировано',
}

/**
 * Sample type enum (matches API)
 */
export enum SampleType {
  DrinkingWater = 'Вода питьевая',
  WaterFromAWell = 'Вода из скважины',
}

/**
 * Table entry type for Sample table
 * This is the shape of data displayed in the table (based on SampleProjection)
 */
export interface SampleTableEntry {
  [SampleAccessorKeys.id]: string;
  [SampleAccessorKeys.code]: string;
  [SampleAccessorKeys.name]?: string;
  [SampleAccessorKeys.selectionDate]?: Date;
  [SampleAccessorKeys.deliveredDate]?: Date;
  [SampleAccessorKeys.contract]?: string;
  [SampleAccessorKeys.research]?: string;
  [SampleAccessorKeys.status]?: ResearchStatus;
  [SampleAccessorKeys.researchStart]?: Date;
  [SampleAccessorKeys.researchEnd]?: Date;
  [SampleAccessorKeys.regulatory]?: string;
}

