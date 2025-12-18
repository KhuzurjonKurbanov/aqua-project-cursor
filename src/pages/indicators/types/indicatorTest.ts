/**
 * Accessor keys for IndicatorTest table columns
 */
export enum IndicatorTestAccessorKeys {
  id = 'id',
  indicatorName = 'indicatorName',
  sampleCode = 'sampleCode',
  testStatus = 'testStatus',
  employeeName = 'employeeName',
  startAt = 'startAt',
  endAt = 'endAt',
}

/**
 * Table entry type for IndicatorTest table
 * This is the shape of data displayed in the table
 */
export interface IndicatorTestTableEntry {
  [IndicatorTestAccessorKeys.id]: string;
  [IndicatorTestAccessorKeys.indicatorName]: string;
  [IndicatorTestAccessorKeys.sampleCode]: string;
  [IndicatorTestAccessorKeys.testStatus]: string;
  [IndicatorTestAccessorKeys.employeeName]: string;
  [IndicatorTestAccessorKeys.startAt]: string;
  [IndicatorTestAccessorKeys.endAt]: string;
}

