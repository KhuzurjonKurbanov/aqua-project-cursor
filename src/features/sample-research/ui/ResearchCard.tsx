import {
  VStack,
  HStack,
  Text,
  Button,
  Badge,
  Box,
  Menu,
  MenuButton,
  MenuList,
  MenuItem,
  IconButton,
  useDisclosure,
} from '@chakra-ui/react';
import { DownloadIcon, TimeIcon } from '@chakra-ui/icons';
import { BsThreeDots } from 'react-icons/bs';
import { ContentCard } from '@/shared/ui';
import { type ResearchCardProps } from '../types';
import { ResearchEditDialog } from './ResearchEditDialog';

export const ResearchCard = ({ data, onUpdate, onAdd, onDelete }: ResearchCardProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure();

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (!data) {
    return (
      <ContentCard flex={1}>
        <Button colorScheme="cyan" onClick={onAdd}>
          Добавить исследование
        </Button>
      </ContentCard>
    );
  }

  return (
    <>
      <ContentCard flex={1}>
        <VStack align="stretch" spacing={3}>
          <Text fontSize="xl" fontWeight="medium">
            Исследование
          </Text>

          <HStack justify="space-between" align="center">
            <HStack spacing={3}>
              <Text fontWeight="medium">{data.researchName}</Text>
              <Badge
                colorScheme="purple"
                px={3}
                py={1}
                borderRadius="full"
                display="flex"
                alignItems="center"
                gap={1}
              >
                <TimeIcon boxSize={3} />
                {data.researchStatus}
              </Badge>
            </HStack>

            <HStack spacing={2}>
              <Button
                leftIcon={<DownloadIcon />}
                colorScheme="gray"
                bg="gray.800"
                color="white"
              >
                Отчет
              </Button>
              <Menu>
                <MenuButton
                  as={IconButton}
                  icon={<BsThreeDots />}
                  variant="ghost"
                  aria-label="Дополнительные действия"
                />
                <MenuList>
                  <MenuItem onClick={onOpen}>Редактировать</MenuItem>
                  <MenuItem onClick={onDelete}>Удалить</MenuItem>
                </MenuList>
              </Menu>
            </HStack>
          </HStack>

          <Box borderLeft="3px solid" borderColor="purple.400" pl={3}>
            <Text>СанПин 1.2.3685-21, раздел 3</Text>
            <Text color="gray.500">
              {formatDate(data.researchStartDate)} — {formatDate(data.researchEndDate)}
            </Text>
          </Box>
        </VStack>
      </ContentCard>

      <ResearchEditDialog
        isOpen={isOpen}
        onClose={onClose}
        data={data}
        onSave={onUpdate}
      />
    </>
  );
};

