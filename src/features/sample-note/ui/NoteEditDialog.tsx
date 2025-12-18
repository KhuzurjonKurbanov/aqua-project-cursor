import {
  VStack,
  HStack,
  Button,
  Textarea,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { CustomDialog } from '@/shared/ui';
import { type NoteData } from '../types';

interface NoteEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data: NoteData;
  onSave: (data: NoteData) => void;
}

export const NoteEditDialog = ({
  isOpen,
  onClose,
  data,
  onSave,
}: NoteEditDialogProps) => {
  const { register, handleSubmit, reset } = useForm<NoteData>({
    defaultValues: data,
  });

  useEffect(() => {
    if (isOpen) {
      reset(data);
    }
  }, [isOpen, data, reset]);

  const handleFormSubmit = (formData: NoteData) => {
    onSave(formData);
    onClose();
  };

  const handleCancel = () => {
    reset(data);
    onClose();
  };

  return (
    <CustomDialog isOpen={isOpen} onClose={onClose} title="Примечание">
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <VStack spacing={5} align="stretch">
          <Textarea
            {...register('additionalInfo')}
            placeholder="Примечание"
            rows={5}
            resize="vertical"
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

