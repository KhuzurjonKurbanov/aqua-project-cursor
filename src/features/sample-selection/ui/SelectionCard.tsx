import {
  Box,
  VStack,
  HStack,
  Text,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { EditIcon } from '@chakra-ui/icons';
import { ContentCard } from '@/shared/ui';
import { type SelectionCardProps } from '../types';
import { SelectionEditDialog } from './SelectionEditDialog';

const formatDateTime = (dateString: string) => {
  return new Date(dateString).toLocaleDateString('ru-RU', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const SelectionCard = ({ data, onUpdate }: SelectionCardProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <ContentCard flex={1} maxW={380}>
        <VStack align="stretch" spacing={4}>
          <HStack justify="space-between" align="center">
            <Text fontSize="xl" fontWeight="medium">
              Отбор
            </Text>
            <IconButton
              aria-label="Редактировать отбор"
              icon={<EditIcon />}
              variant="ghost"
              size="sm"
              onClick={onOpen}
            />
          </HStack>

          <VStack align="stretch" spacing={3}>
            <Box>
              <Text color="gray.500" fontSize="sm">
                Цель
              </Text>
              <Text>{data.purpose}</Text>
            </Box>

            <Box>
              <Text color="gray.500" fontSize="sm">
                Методология
              </Text>
              <Text>{data.methodology}</Text>
            </Box>

            <Box>
              <Text color="gray.500" fontSize="sm">
                Отобрана
              </Text>
              <Text>{formatDateTime(data.selectionDate)}</Text>
            </Box>

            <Box>
              <Text color="gray.500" fontSize="sm">
                Доставлено
              </Text>
              <Text>{formatDateTime(data.deliveryDate)}</Text>
            </Box>
          </VStack>
        </VStack>
      </ContentCard>

      <SelectionEditDialog
        isOpen={isOpen}
        onClose={onClose}
        data={data}
        onSave={onUpdate}
      />
    </>
  );
};

