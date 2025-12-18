import {
  Button,
  Checkbox,
  Flex,
  FormControl,
  FormLabel,
  HStack,
  IconButton,
  Input,
  Modal,
  ModalBody,
  ModalContent,
  ModalHeader,
  ModalOverlay,
  Stack,
  Text,
  useDisclosure,
  VStack,
} from '@chakra-ui/react';
import { CloseIcon } from '@chakra-ui/icons';
import { useForm, Controller } from 'react-hook-form';
import { useEffect } from 'react';

export interface FilterFormValues {
  type_in: {
    drinking_water: boolean;
    well_water: boolean;
  };
  research_start_date: string;
  delivery_start_date: string;
  status_in: {
    planned: boolean;
    in_progress: boolean;
    finished: boolean;
  };
}

const DEFAULT_VALUES: FilterFormValues = {
  type_in: { drinking_water: false, well_water: false },
  research_start_date: '',
  delivery_start_date: '',
  status_in: { planned: false, in_progress: false, finished: false },
};

export interface FilterFormDialogProps {
  onApply: (values: FilterFormValues) => void;
  values?: FilterFormValues;
}

export const FilterFormDialog = ({ onApply, values }: FilterFormDialogProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { control, handleSubmit, reset } = useForm<FilterFormValues>({
    defaultValues: values ?? DEFAULT_VALUES,
  });

  // Sync form with external values
  useEffect(() => {
    if (values) {
      reset(values);
    }
  }, [values, reset]);

  const handleApply = (data: FilterFormValues) => {
    onApply(data);
    onClose();
  };

  const handleCancel = () => {
    reset(values ?? DEFAULT_VALUES);
    onClose();
  };

  return (
    <>
      <Button variant="outline" size="sm" onClick={onOpen}>
        Фильтры
      </Button>

      <Modal isOpen={isOpen} onClose={onClose} size="md" isCentered>
      <ModalOverlay />
      <ModalContent borderRadius="md" p={4}>
        <ModalHeader p={0} pb={6}>
          <HStack justify="space-between" align="center">
            <Text fontSize="xl" fontWeight="bold">
              Фильтры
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

        <ModalBody p={0}>
          <form onSubmit={handleSubmit(handleApply)}>
            <VStack spacing={6} align="stretch">
              {/* type_in Section */}
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                  Источник
                </FormLabel>
                <Stack spacing={2}>
                  <Controller
                    name="type_in.drinking_water"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Checkbox
                        isChecked={value}
                        onChange={(e) => onChange(e.target.checked)}
                        colorScheme="gray"
                      >
                        <Text fontSize="sm">Колодец</Text>
                      </Checkbox>
                    )}
                  />
                  <Controller
                    name="type_in.well_water"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Checkbox
                        isChecked={value}
                        onChange={(e) => onChange(e.target.checked)}
                        colorScheme="gray"
                      >
                        <Text fontSize="sm">Скважина</Text>
                      </Checkbox>
                    )}
                  />
                </Stack>
              </FormControl>

              {/* research_start_date */}
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                  Отобрана
                </FormLabel>
                <Controller
                  name="research_start_date"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      type="date"
                      size="md"
                      borderColor="gray.300"
                    />
                  )}
                />
              </FormControl>

              {/* delivery_start_date */}
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                  Доставлена
                </FormLabel>
                <Controller
                  name="delivery_start_date"
                  control={control}
                  render={({ field }) => (
                    <Input
                      {...field}
                      type="date"
                      size="md"
                      borderColor="gray.300"
                    />
                  )}
                />
              </FormControl>

              {/* status_in Section */}
              <FormControl>
                <FormLabel fontSize="sm" fontWeight="medium" color="gray.700">
                  Исследования
                </FormLabel>
                <Stack spacing={2}>
                  <Controller
                    name="status_in.planned"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Checkbox
                        isChecked={value}
                        onChange={(e) => onChange(e.target.checked)}
                        colorScheme="gray"
                      >
                        <Text fontSize="sm">Запланированы</Text>
                      </Checkbox>
                    )}
                  />
                  <Controller
                    name="status_in.in_progress"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Checkbox
                        isChecked={value}
                        onChange={(e) => onChange(e.target.checked)}
                        colorScheme="gray"
                      >
                        <Text fontSize="sm">В работе</Text>
                      </Checkbox>
                    )}
                  />
                  <Controller
                    name="status_in.finished"
                    control={control}
                    render={({ field: { value, onChange } }) => (
                      <Checkbox
                        isChecked={value}
                        onChange={(e) => onChange(e.target.checked)}
                        colorScheme="gray"
                      >
                        <Text fontSize="sm">Завершены</Text>
                      </Checkbox>
                    )}
                  />
                </Stack>
              </FormControl>

              {/* Action Buttons */}
              <Flex pt={4}>
                <HStack spacing={3}>
                  <Button
                    type="submit"
                    colorScheme="gray"
                    bg="gray.800"
                    color="white"
                    size="md"
                    px={6}
                    _hover={{ bg: 'gray.700' }}
                  >
                    Применить
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="md"
                    onClick={handleCancel}
                  >
                    Отмена
                  </Button>
                </HStack>
              </Flex>
            </VStack>
          </form>
        </ModalBody>
      </ModalContent>
    </Modal>
    </>
  );
};
