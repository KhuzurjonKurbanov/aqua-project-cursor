import {
  VStack,
  HStack,
  Button,
  Input,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { CustomDialog } from '@/shared/ui';
import { type ContractData } from '../types';

interface ContractEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data: ContractData;
  onSave: (data: ContractData) => void;
}

export const ContractEditDialog = ({
  isOpen,
  onClose,
  data,
  onSave,
}: ContractEditDialogProps) => {
  const { register, handleSubmit, reset } = useForm<ContractData>({
    defaultValues: data,
  });

  useEffect(() => {
    if (isOpen) {
      reset(data);
    }
  }, [isOpen, data, reset]);

  const handleFormSubmit = (formData: ContractData) => {
    onSave(formData);
    onClose();
  };

  const handleCancel = () => {
    reset(data);
    onClose();
  };

  return (
    <CustomDialog isOpen={isOpen} onClose={onClose} title="Договор">
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <VStack spacing={5} align="stretch">
          <Input
            {...register('contractNumber')}
            placeholder="Номер договора"
          />

          <HStack spacing={3} pt={4}>
            <Button
              type="submit"
              colorScheme="gray"
              bg="gray.800"
              color="white"
              _hover={{ bg: 'gray.700' }}
            >
              Сохранить
            </Button>
            <Button type="button" variant="ghost" onClick={handleCancel}>
              Отмена
            </Button>
          </HStack>
        </VStack>
      </form>
    </CustomDialog>
  );
};

