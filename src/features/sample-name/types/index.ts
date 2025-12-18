import { SampleSampleTypeEnum } from '@/shared/api/openapi/models';

export interface SampleNameData {
  sampleType: SampleSampleTypeEnum;
}

export interface SampleNameEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  currentType: SampleSampleTypeEnum;
  onSave: (data: SampleNameData) => void;
}

export const SAMPLE_TYPE_OPTIONS = [
  { value: SampleSampleTypeEnum.DrinkingWater, label: 'Вода питьевая' },
  { value: SampleSampleTypeEnum.WaterFromAWell, label: 'Вода из скважины' },
] as const;

