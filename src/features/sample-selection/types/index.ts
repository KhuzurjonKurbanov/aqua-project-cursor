export interface SelectionData {
  methodology: string;
  purpose: string;
  selectionDate: string;
  deliveryDate: string;
}

export interface SelectionCardProps {
  data: SelectionData;
  onUpdate: (data: SelectionData) => void;
}

export const METHODOLOGY_OPTIONS = [
  { value: 'МУК 4.2.2884-11 "Методика отбора проб питьевой воды"', label: 'МУК 4.2.2884-11 "Методика отбора проб питьевой воды"' },
  { value: 'ГОСТ 31861-2012 Вода. Общие требования к отбору проб', label: 'ГОСТ 31861-2012 Вода. Общие требования к отбору проб' },
  { value: 'ГОСТ 17.1.5.05-85 Общие требования к отбору проб поверхностных вод', label: 'ГОСТ 17.1.5.05-85 Общие требования к отбору проб поверхностных вод' },
  { value: 'СанПиН 2.1.4.1074-01 Питьевая вода', label: 'СанПиН 2.1.4.1074-01 Питьевая вода' },
] as const;

export const PURPOSE_OPTIONS = [
  { value: 'Производственный контроль', label: 'Производственный контроль' },
  { value: 'Лабораторный контроль', label: 'Лабораторный контроль' },
  { value: 'Исследование', label: 'Исследование' },
] as const;

