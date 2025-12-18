import {
  VStack,
  HStack,
  Text,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { EditIcon } from '@chakra-ui/icons';
import { ContentCard } from '@/shared/ui';
import { type ContractCardProps } from '../types';
import { ContractEditDialog } from './ContractEditDialog';

export const ContractCard = ({ data, onUpdate }: ContractCardProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  return (
    <>
      <ContentCard flex={1} maxW={380}>
        <VStack align="stretch" spacing={3}>
          <HStack justify="space-between" align="center">
            <Text fontSize="xl" fontWeight="medium">
              Договор
            </Text>
            <IconButton
              aria-label="Редактировать договор"
              icon={<EditIcon />}
              variant="ghost"
              size="sm"
              onClick={onOpen}
            />
          </HStack>

          <Text>{data.contractNumber}</Text>
        </VStack>
      </ContentCard>

      <ContractEditDialog
        isOpen={isOpen}
        onClose={onClose}
        data={data}
        onSave={onUpdate}
      />
    </>
  );
};

