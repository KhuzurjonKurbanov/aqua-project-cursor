import {
  VStack,
  HStack,
  Button,
  FormControl,
  FormLabel,
  FormErrorMessage,
  Input,
  Select,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { CustomDialog } from '@/shared/ui';
import {
  type SelectionData,
  METHODOLOGY_OPTIONS,
  PURPOSE_OPTIONS,
} from '../types';

interface SelectionEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data: SelectionData;
  onSave: (data: SelectionData) => void;
}

export const SelectionEditDialog = ({
  isOpen,
  onClose,
  data,
  onSave,
}: SelectionEditDialogProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SelectionData>({
    defaultValues: data,
  });

  useEffect(() => {
    if (isOpen) {
      reset(data);
    }
  }, [isOpen, data, reset]);

  const handleFormSubmit = (formData: SelectionData) => {
    onSave(formData);
    onClose();
  };

  const handleCancel = () => {
    reset(data);
    onClose();
  };

  return (
    <CustomDialog isOpen={isOpen} onClose={onClose} title="Отбор">
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <VStack spacing={5} align="stretch">
          <FormControl isInvalid={!!errors.methodology}>
            <FormLabel fontSize="sm" fontWeight="medium">
              Методика отбора *
            </FormLabel>
            <Select
              {...register('methodology', {
                required: 'Выберите методику отбора',
              })}
            >
              {METHODOLOGY_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
            <FormErrorMessage>{errors.methodology?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.purpose}>
            <FormLabel fontSize="sm" fontWeight="medium">
              Цель отбора *
            </FormLabel>
            <Select
              {...register('purpose', {
                required: 'Выберите цель отбора',
              })}
            >
              {PURPOSE_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </Select>
            <FormErrorMessage>{errors.purpose?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.selectionDate}>
            <FormLabel fontSize="sm" fontWeight="medium">
              Отобрана *
            </FormLabel>
            <Input
              type="datetime-local"
              {...register('selectionDate', {
                required: 'Укажите дату отбора',
              })}
            />
            <FormErrorMessage>{errors.selectionDate?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.deliveryDate}>
            <FormLabel fontSize="sm" fontWeight="medium">
              Доставлена *
            </FormLabel>
            <Input
              type="datetime-local"
              {...register('deliveryDate', {
                required: 'Укажите дату доставки',
              })}
            />
            <FormErrorMessage>{errors.deliveryDate?.message}</FormErrorMessage>
          </FormControl>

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

