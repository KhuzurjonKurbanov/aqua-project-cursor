import { useNavigate } from 'react-router-dom';
import { useMemo, useState } from 'react';
import { Spinner, Center } from '@chakra-ui/react';
import { AppHeader, ContentCard, Pagination, Table } from '@/shared/ui';
import { getIndicatorTestColumns, getListIndicatorTestData } from './lib';
import type { IndicatorTestTableEntry } from './types';
import { useIndicatorMethodologyTestProjectionSearch } from '@/entities';

export const IndicatorsPage = () => {
  const navigate = useNavigate();
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState('');

  // Fetch data from API
  const { data, isLoading } = useIndicatorMethodologyTestProjectionSearch({
    searchRequests: [
      {
        page_index: page - 1, // API uses 0-based index
        page_size: pageSize,
        query: search || undefined,
      },
    ],
  });

  // Extract results from response
  const apiData = data?.[0]?.results?.page_content ?? [];
  const totalItems = data?.[0]?.results?.total_elements ?? 0;

  // Map API data to table entries
  const tableData = useMemo(
    () => getListIndicatorTestData(apiData),
    [apiData]
  );

  // Handlers
  const handleNameClick = (id: string) => {
    navigate(`/indicators/${id}`);
  };

  const handleActionView = (id: string) => {
    navigate(`/indicators/${id}`);
  };

  const handleActionDelete = (id: string) => {
    console.log('Delete indicator test:', id);
  };

  const handleRowClick = (row: IndicatorTestTableEntry) => {
    navigate(`/indicators/${row.id}`);
  };

  const handleSearch = (value: string) => {
    setSearch(value);
    setPage(1); // Reset to first page on search
  };

  const handleBack = () => {
    navigate(-1);
  };

  // Get columns with handlers
  const columns = useMemo(
    () =>
      getIndicatorTestColumns({
        onNameClick: handleNameClick,
        onActionView: handleActionView,
        onActionDelete: handleActionDelete,
      }),
    []
  );

  if (isLoading) {
    return (
      <Center h="400px">
        <Spinner size="xl" color="blue.500" />
      </Center>
    );
  }

  return (
    <>
      <AppHeader
        title="Массовые коньюнкции козьего молока"
        subtitle="Тест вектор"
        searchValue={search}
        onSearchChange={setSearch}
        onSearchSubmit={handleSearch}
        onBack={handleBack}
        avatarName="Дмитрий Иванов"
        tags={[
          { id: '1', label: 'Завершённые', colorScheme: 'green', showCheck: true },
        ]}
        actions={[
          {
            id: 'edit',
            label: 'Редактировать',
            onClick: () => {
              console.log('Edit action clicked');
            },
          },
          {
            id: 'delete',
            label: 'Удалить',
            onClick: () => {
              console.log('Header delete action clicked');
            },
            isDestructive: true,
          },
        ]}
      />

      <ContentCard>
        <Table<IndicatorTestTableEntry>
          data={tableData}
          columns={columns}
          onRowClick={handleRowClick}
          emptyMessage="No indicator tests found"
          enableSorting
        />
        <Pagination
          total={totalItems}
          page={page}
          pageSize={pageSize}
          setPage={setPage}
          setPageSize={setPageSize}
        />
      </ContentCard>
    </>
  );
};
