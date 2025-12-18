import {
  Modal,
  ModalOverlay,
  ModalContent,
  ModalHeader,
  ModalBody,
  HStack,
  Text,
  IconButton,
} from '@chakra-ui/react';
import { CloseIcon } from '@chakra-ui/icons';
import type { ReactNode } from 'react';

export interface CustomDialogProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export const CustomDialog = ({
  isOpen,
  onClose,
  title,
  children,
}: CustomDialogProps) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
      <ModalOverlay />
      <ModalContent borderRadius="md" p={4}>
        <ModalHeader p={0} pb={6}>
          <HStack justify="space-between" align="center">
            <Text fontSize="xl" fontWeight="bold">
              {title}
            </Text>
            <IconButton
              aria-label="Закрыть"
              icon={<CloseIcon />}
              variant="ghost"
              size="sm"
              onClick={onClose}
            />
          </HStack>
        </ModalHeader>

        <ModalBody p={0}>{children}</ModalBody>
      </ModalContent>
    </Modal>
  );
};

