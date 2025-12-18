import { Button, HStack, Select } from '@chakra-ui/react';
import { useState, useEffect, useCallback } from 'react';
import { CustomDialog } from '@/shared/ui';
import { SampleSampleTypeEnum } from '@/shared/api/openapi/models';
import { SAMPLE_TYPE_OPTIONS, type SampleNameEditDialogProps } from '../types';

export const SampleNameEditDialog = ({
  isOpen,
  onClose,
  currentType,
  onSave,
}: SampleNameEditDialogProps) => {
  const [selectedType, setSelectedType] = useState<SampleSampleTypeEnum>(currentType);

  useEffect(() => {
    if (isOpen) {
      setSelectedType(currentType);
    }
  }, [isOpen, currentType]);

  const handleSave = useCallback(() => {
    onSave({ sampleType: selectedType });
    onClose();
  }, [selectedType, onSave, onClose]);

  return (
    <CustomDialog isOpen={isOpen} onClose={onClose} title="Название">
      <Select
        value={selectedType}
        onChange={(e) => setSelectedType(e.target.value as SampleSampleTypeEnum)}
        mb={6}
      >
        {SAMPLE_TYPE_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>

      <HStack spacing={3}>
        <Button colorScheme="blackAlpha" bg="gray.800" onClick={handleSave}>
          Сохранить
        </Button>
        <Button variant="outline" onClick={onClose}>
          Отмена
        </Button>
      </HStack>
    </CustomDialog>
  );
};

