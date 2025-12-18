import {
  Box,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Radio,
  RadioGroup,
  Stack,
  Text,
  Textarea,
  useToast,
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import { ContentCard } from '@/shared/ui/ContentCard';
import { AppHeader } from '@/shared/ui/AppHeader';
import { useCreateSample } from '@/entities/hooks/sample/useSample';
import {
  SampleSampleTypeEnum,
  SampleSelectionPurposeEnum,
  type Sample,
} from '@/shared/api/openapi/models';

interface SampleFormValues {
  number: string;
  source: 'well' | 'pit';
  collectedDate: string;
  deliveredDate: string;
  passport: string;
  contract: string;
  questionnaire: string;
  note: string;
}

const DEFAULT_VALUES: SampleFormValues = {
  number: '',
  source: 'well',
  collectedDate: '',
  deliveredDate: '',
  passport: '',
  contract: '',
  questionnaire: '',
  note: '',
};

const mapFormToSample = (data: SampleFormValues): Sample => ({
  sample_code: data.number,
  sample_type:
    data.source === 'well'
      ? SampleSampleTypeEnum.WaterFromAWell
      : SampleSampleTypeEnum.DrinkingWater,
  sample_selection_date: new Date(data.collectedDate),
  sample_delivery_date: new Date(data.deliveredDate),
  contract_number: data.contract,
  additional_info: data.note || undefined,
  selection_purpose: SampleSelectionPurposeEnum.Controll,
  selection_regulatory_documentation: {
    dictionary_type: 'SelectionRegulatoryDocumentation',
    parent_item_path: '/',
    item_key: 'GOSTR515922000IK',
  },
});

export const SampleAddPage = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const { mutate: createSample, isPending } = useCreateSample();

  const { control, handleSubmit, register } = useForm<SampleFormValues>({
    defaultValues: DEFAULT_VALUES,
  });

  const handleSave = (data: SampleFormValues) => {
    const sample = mapFormToSample(data);

    createSample(sample, {
      onSuccess: () => {
        toast({
          title: 'Проба создана',
          status: 'success',
          duration: 3000,
        });
        navigate('/samples');
      },
      onError: (error) => {
        toast({
          title: 'Ошибка создания пробы',
          description: error.message,
          status: 'error',
          duration: 5000,
        });
      },
    });
  };

  const handleCancel = () => {
    navigate('/samples');
  };

  return (
    <Box bg="gray.50" minH="100vh">
      <AppHeader
        title="Новая проба"
        subtitle="Пробы"
        onBack={handleCancel}
        actions={
          <HStack spacing={3}>
            <Button
              type="submit"
              form="sample-form"
              bg="gray.800"
              color="white"
              _hover={{ bg: 'gray.700' }}
              isLoading={isPending}
            >
              Сохранить
            </Button>
            <Button variant="ghost" onClick={handleCancel} isDisabled={isPending}>
              Отмена
            </Button>
          </HStack>
        }
      />

      {/* Form Card */}
      <Box px={6}>
        <ContentCard p={6}>
          <form id="sample-form" onSubmit={handleSubmit(handleSave)}>
            <Stack spacing={5} maxW="850px">
              {/* Number */}
              <FormControl isRequired>
                <FormLabel fontSize="sm" color="gray.700">
                  Номер
                </FormLabel>
                <Input
                  {...register('number', { required: true })}
                  maxW="200px"
                  borderColor="gray.300"
                />
              </FormControl>

              {/* Source */}
              <FormControl isRequired>
                <FormLabel fontSize="sm" color="gray.700">
                  Источник
                </FormLabel>
                <Controller
                  name="source"
                  control={control}
                  render={({ field }) => (
                    <RadioGroup {...field}>
                      <HStack spacing={6}>
                        <Radio value="well" colorScheme="gray">
                          <Text fontSize="sm">Скважина</Text>
                        </Radio>
                        <Radio value="pit" colorScheme="gray">
                          <Text fontSize="sm">Колодец</Text>
                        </Radio>
                      </HStack>
                    </RadioGroup>
                  )}
                />
              </FormControl>

              {/* Collected / Delivered */}
              <HStack spacing={4} align="start">
                <FormControl isRequired>
                  <FormLabel fontSize="sm" color="gray.700">
                    Отобрана
                  </FormLabel>
                  <Input
                    {...register('collectedDate', { required: true })}
                    type="date"
                    // maxW="200px"
                    borderColor="gray.300"
                  />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel fontSize="sm" color="gray.700">
                    Доставлена
                  </FormLabel>
                  <Input
                    {...register('deliveredDate', { required: true })}
                    type="date"
                    // maxW="200px"
                    borderColor="gray.300"
                  />
                </FormControl>
              </HStack>

              {/* Sample Passport */}
              <FormControl isRequired>
                <FormLabel fontSize="sm" color="gray.700">
                  Паспорт пробы
                </FormLabel>
                <Input
                  {...register('passport', { required: true })}
                  maxW="200px"
                  borderColor="gray.300"
                />
              </FormControl>

              {/* Contract / Questionnaire */}
              <HStack spacing={4} align="start">
                <FormControl isRequired>
                  <FormLabel fontSize="sm" color="gray.700">
                    Договор
                  </FormLabel>
                  <Input
                    {...register('contract', { required: true })}
                    maxW="400px"
                    borderColor="gray.300"
                  />
                </FormControl>
                <FormControl isRequired>
                  <FormLabel fontSize="sm" color="gray.700">
                    Анкета
                  </FormLabel>
                  <Input
                    {...register('questionnaire', { required: true })}
                    maxW="160px"
                    borderColor="gray.300"
                  />
                </FormControl>
              </HStack>

              {/* Note */}
              <FormControl>
                <FormLabel fontSize="sm" color="gray.700">
                  Примечание
                </FormLabel>
                <Textarea
                  {...register('note')}
                  rows={3}
                  borderColor="gray.300"
                  maxW="850px"
                />
              </FormControl>
            </Stack>
          </form>
        </ContentCard>
      </Box>
    </Box>
  );
};
