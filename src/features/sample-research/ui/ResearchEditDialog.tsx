import {
  VStack,
  HStack,
  Button,
  Input,
  Textarea,
  FormControl,
  FormLabel,
  Select,
} from '@chakra-ui/react';
import { useForm } from 'react-hook-form';
import { useEffect } from 'react';
import { CustomDialog } from '@/shared/ui';
import { type ResearchData } from '../types';

interface ResearchEditFormData {
  researchName: string;
  templateId: string;
  researchStartDate: string;
  researchEndDate: string;
  researchDescription: string;
}

interface ResearchEditDialogProps {
  isOpen: boolean;
  onClose: () => void;
  data: ResearchData;
  onSave: (data: ResearchData) => void;
}

export const ResearchEditDialog = ({
  isOpen,
  onClose,
  data,
  onSave,
}: ResearchEditDialogProps) => {
  const { register, handleSubmit, reset } = useForm<ResearchEditFormData>({
    defaultValues: {
      researchName: data.researchName,
      templateId: data.templateId || '',
      researchStartDate: data.researchStartDate.slice(0, 16),
      researchEndDate: data.researchEndDate.slice(0, 16),
      researchDescription: data.researchDescription,
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        researchName: data.researchName,
        templateId: data.templateId || '',
        researchStartDate: data.researchStartDate.slice(0, 16),
        researchEndDate: data.researchEndDate.slice(0, 16),
        researchDescription: data.researchDescription,
      });
    }
  }, [isOpen, data, reset]);

  const handleFormSubmit = (formData: ResearchEditFormData) => {
    onSave({
      ...data,
      researchName: formData.researchName,
      templateId: formData.templateId || undefined,
      researchStartDate: formData.researchStartDate,
      researchEndDate: formData.researchEndDate,
      researchDescription: formData.researchDescription,
    });
    onClose();
  };

  const handleCancel = () => {
    reset();
    onClose();
  };

  return (
    <CustomDialog isOpen={isOpen} onClose={onClose} title="Исследование">
      <form onSubmit={handleSubmit(handleFormSubmit)}>
        <VStack spacing={4} align="stretch">
          <FormControl isRequired>
            <FormLabel>Название</FormLabel>
            <Input
              {...register('researchName', { required: true })}
              placeholder="Название исследования"
            />
          </FormControl>

          <FormControl>
            <FormLabel>Шаблон</FormLabel>
            <Select
              {...register('templateId')}
              placeholder="Выбрать"
            >
              <option value="template1">Шаблон 1</option>
              <option value="template2">Шаблон 2</option>
            </Select>
          </FormControl>

          <HStack spacing={4}>
            <FormControl isRequired>
              <FormLabel>Начало</FormLabel>
              <Input
                {...register('researchStartDate', { required: true })}
                type="datetime-local"
              />
            </FormControl>

            <FormControl>
              <FormLabel>Окончание</FormLabel>
              <Input
                {...register('researchEndDate')}
                type="datetime-local"
              />
            </FormControl>
          </HStack>

          <FormControl>
            <FormLabel>Описание</FormLabel>
            <Textarea
              {...register('researchDescription')}
              placeholder="Описание исследования"
              rows={3}
              resize="vertical"
            />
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

