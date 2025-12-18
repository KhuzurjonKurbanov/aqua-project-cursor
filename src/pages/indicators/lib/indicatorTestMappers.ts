import type { IndicatorMethodologyTestProjection } from '@/shared/api/openapi/models';
import {
  IndicatorTestAccessorKeys,
  IndicatorTestTableEntry,
} from '../types/indicatorTest';

/**
 * Formats a Date to a localized string
 */
const formatDate = (date?: Date): string => {
  if (!date) return '-';
  return date.toLocaleDateString('ru-RU', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

/**
 * Maps a single IndicatorMethodologyTestProjection to IndicatorTestTableEntry
 */
export const getIndicatorTestData = (
  test: IndicatorMethodologyTestProjection
): IndicatorTestTableEntry => {
  return {
    [IndicatorTestAccessorKeys.id]:
      test.indicator_methodology_test_id || 'unknown',
    [IndicatorTestAccessorKeys.indicatorName]: test.indicator_name || '-',
    [IndicatorTestAccessorKeys.sampleCode]: test.sample_code || '-',
    [IndicatorTestAccessorKeys.testStatus]: test.test_status || '-',
    [IndicatorTestAccessorKeys.employeeName]: test.employee_name || '-',
    [IndicatorTestAccessorKeys.startAt]: formatDate(test.start_at),
    [IndicatorTestAccessorKeys.endAt]: formatDate(test.end_at),
  };
};

/**
 * Maps an array of IndicatorMethodologyTestProjection to IndicatorTestTableEntry[]
 */
export const getListIndicatorTestData = (
  tests: IndicatorMethodologyTestProjection[]
): IndicatorTestTableEntry[] => {
  return tests.map((test) => getIndicatorTestData(test));
};

