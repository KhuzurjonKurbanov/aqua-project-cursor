import { Box, Spinner, Center, Text } from '@chakra-ui/react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { AppHeader, ContentCard, FilterFormDialog, Table, type FilterFormValues } from '@/shared/ui';
import { useSampleProjectionSearch } from '@/entities';
import { getSampleColumns, getSampleColumnVisibility, mapSampleProjectionsToTableEntries } from './lib';
import type { SampleTableEntry } from './types';
import type { SampleProjectionFilteringRequest } from '@/shared/api/openapi/models';
import {
  SampleProjectionFilteringRequestTypeInEnum as TypeEnum,
  SampleProjectionFilteringRequestStatusInEnum as StatusEnum,
} from '@/shared/api/openapi/models';

const PAGE_SIZE = 100;
const SEARCH_DEBOUNCE_MS = 400;

const PARAMS = {
  q: 'q',
  type_drinking: 'type_in_drinking_water',
  type_well: 'type_in_well_water',
  research_date: 'research_start_date',
  delivery_date: 'delivery_start_date',
  status_planned: 'status_in_planned',
  status_progress: 'status_in_progress',
  status_finished: 'status_in_finished',
} as const;

// Stable column reference
const columns = getSampleColumns();
const columnVisibility = getSampleColumnVisibility();

const parseFiltersFromParams = (params: URLSearchParams): FilterFormValues => {
  const getBool = (key: string) => params.get(key) === 'true';
  return {
    type_in: {
      drinking_water: getBool(PARAMS.type_drinking),
      well_water: getBool(PARAMS.type_well),
    },
    research_start_date: params.get(PARAMS.research_date) ?? '',
    delivery_start_date: params.get(PARAMS.delivery_date) ?? '',
    status_in: {
      planned: getBool(PARAMS.status_planned),
      in_progress: getBool(PARAMS.status_progress),
      finished: getBool(PARAMS.status_finished),
    },
  };
};

const buildFilteringRequest = (values: FilterFormValues): SampleProjectionFilteringRequest | undefined => {
  const typeIn = [
    values.type_in.drinking_water && TypeEnum.DrinkingWater,
    values.type_in.well_water && TypeEnum.WaterFromAWell,
  ].filter(Boolean) as TypeEnum[];

  const statusIn = [
    values.status_in.planned && StatusEnum.Planned,
    values.status_in.in_progress && StatusEnum.InProgress,
    values.status_in.finished && StatusEnum.Finished,
  ].filter(Boolean) as StatusEnum[];

  const filtering: SampleProjectionFilteringRequest = {
    ...(typeIn.length && { type_in: typeIn }),
    ...(statusIn.length && { status_in: statusIn }),
    ...(values.research_start_date && { research_start_date: new Date(values.research_start_date) }),
    ...(values.delivery_start_date && { delivery_start_date: new Date(values.delivery_start_date) }),
  };

  return Object.keys(filtering).length ? filtering : undefined;
};

export const SamplesPage = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const debounceRef = useRef<ReturnType<typeof setTimeout>>();

  // Search state
  const searchFromUrl = searchParams.get(PARAMS.q) ?? '';
  const [searchInput, setSearchInput] = useState(searchFromUrl);

  // Sync input when URL changes externally (e.g., browser back/forward)
  useEffect(() => {
    setSearchInput(searchFromUrl);
  }, [searchFromUrl]);

  // Debounced search URL update
  useEffect(() => {
    if (searchInput === searchFromUrl) return;

    debounceRef.current = setTimeout(() => {
      setSearchParams(prev => {
        const newParams = new URLSearchParams(prev);
        searchInput ? newParams.set(PARAMS.q, searchInput) : newParams.delete(PARAMS.q);
        return newParams;
      });
    }, SEARCH_DEBOUNCE_MS);

    return () => clearTimeout(debounceRef.current);
  }, [searchInput, searchFromUrl, setSearchParams]);

  // Parse filters from URL
  const filterValues = useMemo(() => parseFiltersFromParams(searchParams), [searchParams]);
  const filtering = useMemo(() => buildFilteringRequest(filterValues), [filterValues]);

  // Fetch data
  const { data, isLoading, isError, error } = useSampleProjectionSearch({
    searchRequests: [{
      page_index: 0,
      // page_size: PAGE_SIZE,
      query: searchFromUrl || undefined,
      filtering,
    }],
  });

  const tableData = useMemo(() => {
    const content = data?.[0]?.results?.page_content;
    return content ? mapSampleProjectionsToTableEntries(content) : [];
  }, [data]);

  // Handlers
  const handleRowClick = useCallback(
    (row: SampleTableEntry) => navigate(`/samples/${row.sample_id}`),
    [navigate]
  );

  const handleApplyFilters = useCallback((values: FilterFormValues) => {
    setSearchParams(prev => {
      const params = new URLSearchParams(prev);
      const set = (key: string, val: string | boolean) => 
        val && val !== 'false' ? params.set(key, String(val)) : params.delete(key);

      set(PARAMS.type_drinking, values.type_in.drinking_water);
      set(PARAMS.type_well, values.type_in.well_water);
      set(PARAMS.research_date, values.research_start_date);
      set(PARAMS.delivery_date, values.delivery_start_date);
      set(PARAMS.status_planned, values.status_in.planned);
      set(PARAMS.status_progress, values.status_in.in_progress);
      set(PARAMS.status_finished, values.status_in.finished);
      return params;
    });
  }, [setSearchParams]);

  const handleBack = useCallback(() => navigate(-1), [navigate]);
  const handleAdd = useCallback(() => navigate('/samples/add'), [navigate]);

  // Content renderer
  const renderContent = () => {
    if (isLoading) {
      return (
        <Center h="200px">
          <Spinner size="lg" color="cyan.500" />
        </Center>
      );
    }

    if (isError) {
      return (
        <Center h="200px">
          <Text color="red.500">
            Ошибка загрузки данных: {error?.message || 'Неизвестная ошибка'}
          </Text>
        </Center>
      );
    }

    return (
      <Table<SampleTableEntry>
        data={tableData}
        columns={columns}
        onRowClick={handleRowClick}
        columnVisibility={columnVisibility}
        emptyMessage="Пробы не найдены"
        enableSorting
      />
    );
  };

  // Memoized actions to prevent re-renders
  const actions = useMemo(() => [
    { id: 'add', label: 'Добавить пробу', onClick: handleAdd }
  ], [handleAdd]);

  return (
    <Box>
      <AppHeader
        title="Пробы"
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        onBack={handleBack}
        tags={<FilterFormDialog onApply={handleApplyFilters} values={filterValues} />}
        actions={actions}
      />
      <ContentCard>{renderContent()}</ContentCard>
    </Box>
  );
};
