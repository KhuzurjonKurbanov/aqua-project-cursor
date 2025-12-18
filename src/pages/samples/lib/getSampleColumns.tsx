import { Badge, Text } from '@chakra-ui/react';
import { ColumnDef } from '@tanstack/react-table';
import {
  SampleAccessorKeys,
  ResearchStatus,
  SampleTableEntry,
} from '../types/sample';

const statusColorScheme: Record<ResearchStatus, string> = {
  [ResearchStatus.InProgress]: 'yellow',
  [ResearchStatus.Finished]: 'green',
  [ResearchStatus.Planned]: 'blue',
};

/**
 * Formats a date for display
 */
const formatDate = (date?: Date): string => {
  if (!date) return '-';
  return new Date(date).toLocaleDateString();
};

/**
 * Returns column definitions for the Sample table
 */
export const getSampleColumns = (): ColumnDef<SampleTableEntry>[] => {
  const columns: ColumnDef<SampleTableEntry>[] = [
    {
      accessorKey: SampleAccessorKeys.id,
      header: 'ID',
      cell: ({ cell }) => (
        <Text fontSize="sm" color="gray.600">
          {cell.getValue() as string}
        </Text>
      ),
    },
    {
      accessorKey: SampleAccessorKeys.code,
      header: 'Код пробы',
      cell: ({ cell }) => (
        <Text fontWeight="medium">{cell.getValue() as string}</Text>
      ),
    },
    {
      accessorKey: SampleAccessorKeys.name,
      header: 'Название',
      cell: ({ cell }) => (
        <Text fontWeight="medium">{cell.getValue() as string}</Text>
      ),
    },
    {
      accessorKey: SampleAccessorKeys.contract,
      header: 'Номер договора',
      cell: ({ cell }) => (cell.getValue() as string) || '-',
    },
    {
      accessorKey: SampleAccessorKeys.selectionDate,
      header: 'Дата отбора',
      cell: ({ cell }) => formatDate(cell.getValue() as Date | undefined),
    },
    {
      accessorKey: SampleAccessorKeys.deliveredDate,
      header: 'Дата доставки',
      cell: ({ cell }) => formatDate(cell.getValue() as Date | undefined),
    },
    {
      accessorKey: SampleAccessorKeys.research,
      header: 'Исследование',
      cell: ({ cell }) => (cell.getValue() as string) || '-',
    },
    {
      accessorKey: SampleAccessorKeys.status,
      header: 'Статус',
      cell: ({ cell }) => {
        const value = cell.getValue() as ResearchStatus | undefined;
        if (!value) return '-';
        return <Badge colorScheme={statusColorScheme[value]}>{value}</Badge>;
      },
    },
    {
      accessorKey: SampleAccessorKeys.researchStart,
      header: 'Начало исследования',
      cell: ({ cell }) => formatDate(cell.getValue() as Date | undefined),
    },
    {
      accessorKey: SampleAccessorKeys.researchEnd,
      header: 'Окончание исследования',
      cell: ({ cell }) => formatDate(cell.getValue() as Date | undefined),
    },
  ];

  return columns;
};

/**
 * Returns column visibility configuration for Sample table
 */
export const getSampleColumnVisibility = (): Record<SampleAccessorKeys, boolean> => {
  return {
    [SampleAccessorKeys.id]: false,
    [SampleAccessorKeys.code]: true,
    [SampleAccessorKeys.name]: true,
    [SampleAccessorKeys.selectionDate]: true,
    [SampleAccessorKeys.deliveredDate]: true,
    [SampleAccessorKeys.contract]: true,
    [SampleAccessorKeys.research]: true,
    [SampleAccessorKeys.status]: true,
    [SampleAccessorKeys.researchStart]: false,
    [SampleAccessorKeys.researchEnd]: false,
    [SampleAccessorKeys.regulatory]: false,
  };
};
