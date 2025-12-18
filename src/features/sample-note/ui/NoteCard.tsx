import {
  VStack,
  HStack,
  Text,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { EditIcon } from '@chakra-ui/icons';
import { ContentCard } from '@/shared/ui';
import { type NoteCardProps } from '../types';
import { NoteEditDialog } from './NoteEditDialog';

export const NoteCard = ({ data, onUpdate }: NoteCardProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <ContentCard flex={1} maxW={380}>
        <VStack align="stretch" spacing={3}>
          <HStack justify="space-between" align="center">
            <Text fontSize="xl" fontWeight="medium">
              Примечание
            </Text>
            <IconButton
              aria-label="Редактировать примечание"
              icon={<EditIcon />}
              variant="ghost"
              size="sm"
              onClick={onOpen}
            />
          </HStack>

          <Text color={data.additionalInfo ? 'inherit' : 'gray.500'}>
            {data.additionalInfo || 'Не указано'}
          </Text>
        </VStack>
      </ContentCard>

      <NoteEditDialog
        isOpen={isOpen}
        onClose={onClose}
        data={data}
        onSave={onUpdate}
      />
    </>
  );
};

