import { Badge, Flex, Link, MenuItem, MenuList, IconButton, Menu, MenuButton } from '@chakra-ui/react';
import { Link as RouterLink } from 'react-router-dom';
import { ColumnDef } from '@tanstack/react-table';
import { FiMoreVertical, FiEye, FiTrash2 } from 'react-icons/fi';
import {
  IndicatorTestAccessorKeys,
  IndicatorTestTableEntry,
} from '../types/indicatorTest';

interface GetIndicatorTestColumnsProps {
  onActionView?: (id: string) => void;
  onActionDelete?: (id: string) => void;
  onNameClick?: (id: string) => void;
}

/**
 * Returns column definitions for the IndicatorTest table
 */
export const getIndicatorTestColumns = ({
  onActionView,
  onActionDelete,
  onNameClick,
}: GetIndicatorTestColumnsProps = {}): ColumnDef<IndicatorTestTableEntry>[] => {
  const columns: ColumnDef<IndicatorTestTableEntry>[] = [
    {
      accessorKey: IndicatorTestAccessorKeys.indicatorName,
      header: 'Indicator Name',
      sortDescFirst: true,
      cell: ({ cell, row }) => {
        const value = cell.getValue() as string;
        const id = row.original.id;

        if (onNameClick && id) {
          return (
            <Link
              as={RouterLink}
              color="cyan.600"
              fontWeight="medium"
              whiteSpace="nowrap"
              to="#"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                onNameClick(id);
              }}
            >
              {value}
            </Link>
          );
        }
        return value;
      },
    },
    {
      accessorKey: IndicatorTestAccessorKeys.sampleCode,
      header: 'Sample Code',
      cell: ({ cell }) => cell.getValue() as string,
    },
    {
      accessorKey: IndicatorTestAccessorKeys.testStatus,
      header: 'Status',
      cell: ({ cell }) => {
        const value = cell.getValue() as string;
        const colorScheme = getStatusColorScheme(value);
        return <Badge colorScheme={colorScheme}>{value}</Badge>;
      },
    },
    {
      accessorKey: IndicatorTestAccessorKeys.employeeName,
      header: 'Employee',
      cell: ({ cell }) => cell.getValue() as string,
    },
    {
      accessorKey: IndicatorTestAccessorKeys.startAt,
      header: 'Start Date',
      cell: ({ cell }) => cell.getValue() as string,
    },
    {
      accessorKey: IndicatorTestAccessorKeys.endAt,
      header: 'End Date',
      cell: ({ cell }) => cell.getValue() as string,
    },
    {
      accessorKey: 'actions',
      header: '',
      enableSorting: false,
      cell: ({ row }) => {
        const id = row.original.id;
        if (!id) {
          return null;
        }

        return (
          <Flex justify="flex-end" onClick={(e) => e.stopPropagation()}>
            <Menu>
              <MenuButton
                as={IconButton}
                icon={<FiMoreVertical />}
                variant="ghost"
                size="sm"
                aria-label="Actions"
              />
              <MenuList>
                {onActionView && (
                  <MenuItem
                    onClick={() => onActionView(id)}
                    icon={<FiEye />}
                  >
                    View
                  </MenuItem>
                )}
                {onActionDelete && (
                  <MenuItem
                    onClick={() => onActionDelete(id)}
                    icon={<FiTrash2 />}
                    color="red.500"
                  >
                    Delete
                  </MenuItem>
                )}
              </MenuList>
            </Menu>
          </Flex>
        );
      },
    },
  ];

  return columns;
};

/**
 * Returns color scheme based on test status
 */
const getStatusColorScheme = (status: string): string => {
  switch (status) {
    case 'В процессе':
      return 'blue';
    case 'Завершен':
      return 'green';
    case 'Запланирован':
      return 'yellow';
    default:
      return 'gray';
  }
};

/**
 * Returns column visibility configuration for IndicatorTest table
 */
export const getIndicatorTestColumnVisibility = (): Record<
  IndicatorTestAccessorKeys | 'actions',
  boolean
> => {
  return {
    [IndicatorTestAccessorKeys.id]: false,
    [IndicatorTestAccessorKeys.indicatorName]: true,
    [IndicatorTestAccessorKeys.sampleCode]: true,
    [IndicatorTestAccessorKeys.testStatus]: true,
    [IndicatorTestAccessorKeys.employeeName]: true,
    [IndicatorTestAccessorKeys.startAt]: true,
    [IndicatorTestAccessorKeys.endAt]: true,
    actions: true,
  };
};

