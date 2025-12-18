import { createColumnHelper, type ColumnDef } from '@tanstack/react-table';

/**
 * Creates a column helper for the specified entity type.
 *
 * @example
 * const columns = getColumns<User>((helper) => [
 *   helper.accessor('name', { header: 'Name' }),
 *   helper.accessor('email', { header: 'Email' }),
 * ]);
 */
export const getColumns = <TData>(
  columnBuilder: (
    helper: ReturnType<typeof createColumnHelper<TData>>
  ) => ColumnDef<TData, any>[]
): ColumnDef<TData, any>[] => {
  const columnHelper = createColumnHelper<TData>();
  return columnBuilder(columnHelper);
};

export { createColumnHelper };

export type { ColumnDef, CellContext, HeaderContext } from '@tanstack/react-table';
