import {
  Table as ChakraTable,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  Box,
  Text,
  Flex,
  IconButton,
  Collapse,
} from '@chakra-ui/react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getExpandedRowModel,
  flexRender,
  type ColumnDef,
  type SortingState,
  type VisibilityState,
  type Row,
} from '@tanstack/react-table';
import { useState, useMemo, Fragment, type ReactNode } from 'react';
import {
  TriangleDownIcon,
  TriangleUpIcon,
  ChevronDownIcon,
  ChevronRightIcon,
} from '@chakra-ui/icons';

export interface TableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData, any>[];
  onRowClick?: (row: TData) => void;
  emptyMessage?: string;
  enableSorting?: boolean;
  columnVisibility?: VisibilityState;
  renderExpandedContent?: (row: TData) => ReactNode | null | undefined;
}

export const Table = <TData,>({
  data,
  columns,
  onRowClick,
  emptyMessage = 'No data available',
  enableSorting = true,
  columnVisibility,
  renderExpandedContent,
}: TableProps<TData>) => {
  const [sorting, setSorting] = useState<SortingState>([]);

  const isExpandable = !!renderExpandedContent;

  const expandColumn: ColumnDef<TData, unknown> = useMemo(
    () => ({
      id: '_expand',
      header: () => null,
      cell: ({ row }: { row: Row<TData> }) => {
        const content = renderExpandedContent?.(row.original);
        if (content === null || content === undefined) {
          return <Box w={8} />;
        }
        return (
          <IconButton
            aria-label={row.getIsExpanded() ? 'Collapse' : 'Expand'}
            icon={
              row.getIsExpanded() ? <ChevronDownIcon /> : <ChevronRightIcon />
            }
            size="xs"
            variant="ghost"
            onClick={(e) => {
              e.stopPropagation();
              row.toggleExpanded();
            }}
          />
        );
      },
      size: 40,
      enableSorting: false,
    }),
    [renderExpandedContent]
  );

  const tableColumns = useMemo(
    () => (isExpandable ? [expandColumn, ...columns] : columns),
    [columns, expandColumn, isExpandable]
  );

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: { sorting, columnVisibility },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: enableSorting ? getSortedRowModel() : undefined,
    getExpandedRowModel: isExpandable ? getExpandedRowModel() : undefined,
    enableExpanding: isExpandable,
    getRowCanExpand: (row) => {
      if (!renderExpandedContent) return false;
      const content = renderExpandedContent(row.original);
      return content !== null && content !== undefined;
    },
  });

  if (data.length === 0) {
    return (
      <Box py={10} textAlign="center">
        <Text color="gray.500">{emptyMessage}</Text>
      </Box>
    );
  }

  return (
    <TableContainer>
      <ChakraTable variant="simple">
        <Thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <Tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const canSort = header.column.getCanSort();
                const sortDirection = header.column.getIsSorted();
                return (
                  <Th
                    key={header.id}
                    cursor={canSort ? 'pointer' : 'default'}
                    onClick={
                      canSort
                        ? header.column.getToggleSortingHandler()
                        : undefined
                    }
                    _hover={canSort ? { bg: 'gray.200' } : undefined}
                    userSelect="none"
                  >
                    <Flex align="center" gap={1}>
                      {flexRender(
                        header.column.columnDef.header,
                        header.getContext()
                      )}
                      {sortDirection === 'asc' && <TriangleUpIcon boxSize={3} />}
                      {sortDirection === 'desc' && (
                        <TriangleDownIcon boxSize={3} />
                      )}
                    </Flex>
                  </Th>
                );
              })}
            </Tr>
          ))}
        </Thead>
        <Tbody>
          {table.getRowModel().rows.map((row) => {
            const expandedContent = renderExpandedContent?.(row.original);
            const hasExpandedContent =
              expandedContent !== null && expandedContent !== undefined;
            const isExpanded = row.getIsExpanded();

            return (
              <Fragment key={row.id}>
                <Tr
                  onClick={() => onRowClick?.(row.original)}
                  cursor={onRowClick ? 'pointer' : 'default'}
                  _hover={{ bg: onRowClick ? 'cyan.50' : 'gray.50' }}
                >
                  {row.getVisibleCells().map((cell) => (
                    <Td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </Td>
                  ))}
                </Tr>
                {hasExpandedContent && (
                  <Tr>
                    <Td colSpan={row.getVisibleCells().length} p={0}>
                      <Collapse in={isExpanded} animateOpacity>
                        <Box p={4} bg="gray.50">
                          {expandedContent}
                        </Box>
                      </Collapse>
                    </Td>
                  </Tr>
                )}
              </Fragment>
            );
          })}
        </Tbody>
      </ChakraTable>
    </TableContainer>
  );
};
