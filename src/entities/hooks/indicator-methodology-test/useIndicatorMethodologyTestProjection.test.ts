import { describe, it, expect, vi, beforeEach } from 'vitest';
import { waitFor } from '@testing-library/react';
import { renderHookWithClient } from '@/test/utils';
import { indicatorMethodologyTestProjectionApi } from '@/shared/api';
import {
  IndicatorMethodologyTestProjectionTestStatusEnum,
  type IndicatorMethodologyTestProjectionSearchRequest,
  type IndicatorMethodologyTestProjectionSearchResponse,
} from '@/shared/api/openapi/models';
import {
  useIndicatorMethodologyTestProjectionSearch,
  useIndicatorMethodologyTestProjectionSearchMutation,
  indicatorMethodologyTestProjectionKeys,
} from './useIndicatorMethodologyTestProjection';

// Mock the API
vi.mock('@/shared/api', () => ({
  indicatorMethodologyTestProjectionApi: {
    batchIndicatorMethodologyTestProjectionSearch: vi.fn(),
  },
}));

const mockApi = vi.mocked(indicatorMethodologyTestProjectionApi);

describe('useIndicatorMethodologyTestProjection', () => {
  const mockSearchRequest: IndicatorMethodologyTestProjectionSearchRequest = {
    page_index: 0,
    page_size: 10,
    query: 'test',
  };

  const mockSearchResponse: IndicatorMethodologyTestProjectionSearchResponse = {
    status: 200,
    results: {
      page_content: [
        {
          indicator_methodology_test_id: '1',
          indicator_name: 'pH Level',
          sample_code: 'SAMPLE-001',
          test_status: IndicatorMethodologyTestProjectionTestStatusEnum.InProgress,
          employee_name: 'John Doe',
        },
      ],
      total_elements: 1,
      total_pages: 1,
      page_size: 10,
      page_index: 0,
    },
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('indicatorMethodologyTestProjectionKeys', () => {
    it('should generate correct query keys', () => {
      expect(indicatorMethodologyTestProjectionKeys.all).toEqual([
        'indicatorMethodologyTestProjection',
      ]);

      expect(
        indicatorMethodologyTestProjectionKeys.search([mockSearchRequest])
      ).toEqual([
        'indicatorMethodologyTestProjection',
        'search',
        [mockSearchRequest],
      ]);
    });
  });

  describe('useIndicatorMethodologyTestProjectionSearch', () => {
    it('should fetch data successfully', async () => {
      mockApi.batchIndicatorMethodologyTestProjectionSearch.mockResolvedValue([
        mockSearchResponse,
      ]);

      const { result } = renderHookWithClient(() =>
        useIndicatorMethodologyTestProjectionSearch({
          searchRequests: [mockSearchRequest],
        })
      );

      expect(result.current.isLoading).toBe(true);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual([mockSearchResponse]);
      expect(
        mockApi.batchIndicatorMethodologyTestProjectionSearch
      ).toHaveBeenCalledWith({
        indicatorMethodologyTestProjectionSearchRequest: [mockSearchRequest],
      });
    });

    it('should not fetch when disabled', () => {
      const { result } = renderHookWithClient(() =>
        useIndicatorMethodologyTestProjectionSearch({
          searchRequests: [mockSearchRequest],
          enabled: false,
        })
      );

      expect(result.current.isLoading).toBe(false);
      expect(result.current.isFetching).toBe(false);
      expect(
        mockApi.batchIndicatorMethodologyTestProjectionSearch
      ).not.toHaveBeenCalled();
    });

    it('should not fetch when searchRequests is empty', () => {
      const { result } = renderHookWithClient(() =>
        useIndicatorMethodologyTestProjectionSearch({
          searchRequests: [],
        })
      );

      expect(result.current.isLoading).toBe(false);
      expect(
        mockApi.batchIndicatorMethodologyTestProjectionSearch
      ).not.toHaveBeenCalled();
    });

    it('should handle API error', async () => {
      const error = new Error('API Error');
      mockApi.batchIndicatorMethodologyTestProjectionSearch.mockRejectedValue(
        error
      );

      const { result } = renderHookWithClient(() =>
        useIndicatorMethodologyTestProjectionSearch({
          searchRequests: [mockSearchRequest],
        })
      );

      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toEqual(error);
    });
  });

  describe('useIndicatorMethodologyTestProjectionSearchMutation', () => {
    it('should mutate data successfully', async () => {
      mockApi.batchIndicatorMethodologyTestProjectionSearch.mockResolvedValue([
        mockSearchResponse,
      ]);

      const { result } = renderHookWithClient(() =>
        useIndicatorMethodologyTestProjectionSearchMutation()
      );

      result.current.mutate([mockSearchRequest]);

      await waitFor(() => {
        expect(result.current.isSuccess).toBe(true);
      });

      expect(result.current.data).toEqual([mockSearchResponse]);
      expect(
        mockApi.batchIndicatorMethodologyTestProjectionSearch
      ).toHaveBeenCalledWith({
        indicatorMethodologyTestProjectionSearchRequest: [mockSearchRequest],
      });
    });

    it('should handle mutation error', async () => {
      const error = new Error('Mutation Error');
      mockApi.batchIndicatorMethodologyTestProjectionSearch.mockRejectedValue(
        error
      );

      const { result } = renderHookWithClient(() =>
        useIndicatorMethodologyTestProjectionSearchMutation()
      );

      result.current.mutate([mockSearchRequest]);

      await waitFor(() => {
        expect(result.current.isError).toBe(true);
      });

      expect(result.current.error).toEqual(error);
    });
  });
});
