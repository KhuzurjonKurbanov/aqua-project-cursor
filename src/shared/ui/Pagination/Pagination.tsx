import { ArrowBackIcon, ArrowForwardIcon } from '@chakra-ui/icons';
import { Box, Button, Flex, Text } from '@chakra-ui/react';
import { Dispatch, SetStateAction } from 'react';

export interface PaginationProps {
  /** Total number of items */
  total: number;
  /** Current page (1-indexed) */
  page: number;
  /** Items per page */
  pageSize: number;
  /** Setter for current page */
  setPage: Dispatch<SetStateAction<number>>;
  /** Setter for page size */
  setPageSize: Dispatch<SetStateAction<number>>;
  /** Available page size options */
  pageSizeOptions?: number[];
  /** Number of visible page buttons */
  visiblePages?: number;
}

export const Pagination = ({
  total,
  page,
  pageSize,
  setPage,
  setPageSize,
  pageSizeOptions = [5, 10, 20, 50],
  visiblePages = 5,
}: PaginationProps) => {
  const totalPages = Math.ceil(total / pageSize);

  let startPage = Math.max(1, page - Math.floor(visiblePages / 2));
  let endPage = startPage + visiblePages - 1;

  if (endPage > totalPages) {
    endPage = totalPages;
    startPage = Math.max(1, endPage - visiblePages + 1);
  }

  const startItem = total === 0 ? 0 : (page - 1) * pageSize + 1;
  const endItem = Math.min(page * pageSize, total);

  const handlePageSizeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setPageSize(Number(e.target.value));
    setPage(1);
  };

  if (totalPages === 0) {
    return null;
  }

  return (
    <Flex
      justify="space-between"
      align="center"
      py={6}
      mt={6}
      flexWrap="wrap"
      gap={4}
    >
      {/* Left side: Items info and page size selector */}
      <Flex align="center" gap={3}>
        <Text fontSize="sm" color="gray.600">
          {`${startItem}–${endItem} of ${total}`}
        </Text>

        <select
          value={pageSize}
          onChange={handlePageSizeChange}
          style={{
            padding: '6px 10px',
            borderRadius: '6px',
            border: '1px solid #CBD5E0',
            backgroundColor: 'white',
            width: 90,
          }}
        >
          {pageSizeOptions.map((size) => (
            <option key={size} value={size}>
              {size}
            </option>
          ))}
        </select>
      </Flex>

      {/* Right side: Navigation */}
      <Flex align="center" gap={2}>
        <Button
          size="sm"
          leftIcon={<ArrowBackIcon />}
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          isDisabled={page === 1}
          variant="ghost"
          colorScheme="gray"
          aria-label="Previous page"
        />

        {Array.from({ length: endPage - startPage + 1 }, (_, i) => {
          const pageNumber = startPage + i;

          return (
            <Button
              key={pageNumber}
              size="sm"
              onClick={() => setPage(pageNumber)}
              variant={page === pageNumber ? 'solid' : 'ghost'}
              colorScheme={page === pageNumber ? 'gray' : undefined}
              aria-label={`Page ${pageNumber}`}
              aria-current={page === pageNumber ? 'page' : undefined}
            >
              {pageNumber}
            </Button>
          );
        })}

        {endPage < totalPages && (
          <>
            <Box px={2} color="gray.500">
              …
            </Box>
            <Button
              size="sm"
              onClick={() => setPage(totalPages)}
              variant="ghost"
              aria-label={`Page ${totalPages}`}
            >
              {totalPages}
            </Button>
          </>
        )}

        <Button
          size="sm"
          rightIcon={<ArrowForwardIcon />}
          onClick={() => setPage((p) => (p < totalPages ? p + 1 : p))}
          isDisabled={page === totalPages}
          variant="ghost"
          colorScheme="gray"
          aria-label="Next page"
        />
      </Flex>
    </Flex>
  );
};
