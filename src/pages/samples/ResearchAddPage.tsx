import {
  Box,
  Button,
  VStack,
  HStack,
  Text,
  Input,
  Textarea,
  Select,
  Checkbox,
  FormControl,
  FormLabel,
  Circle,
  Flex,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { CheckIcon } from '@chakra-ui/icons';
import { AppHeader, ContentCard } from '@/shared/ui';

interface ResearchFormData {
  templateId: string;
  selectedTests: string[];
  researchName: string;
  researchStartDate: string;
  researchEndDate: string;
  researchDescription: string;
}

const STEPS = [
  { id: 1, title: 'Шаблон и тесты' },
  { id: 2, title: 'Об исследовании' },
  { id: 3, title: 'Подтверждение' },
];

const MOCK_TESTS = [
  { id: 'test1', name: 'Споры сульфитредуцирующих клостридий' },
  { id: 'test2', name: 'Цветность' },
  { id: 'test3', name: 'Мутность' },
  { id: 'test4', name: 'Запах' },
  { id: 'test5', name: 'Привкус' },
];

export const ResearchAddPage = () => {
  const { id: sampleId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);

  const { register, handleSubmit, watch, setValue } = useForm<ResearchFormData>({
    defaultValues: {
      templateId: '',
      selectedTests: [],
      researchName: '',
      researchStartDate: '',
      researchEndDate: '',
      researchDescription: '',
    },
  });

  const selectedTests = watch('selectedTests');

  const handleTestToggle = (testId: string) => {
    const current = selectedTests || [];
    if (current.includes(testId)) {
      setValue('selectedTests', current.filter((id) => id !== testId));
    } else {
      setValue('selectedTests', [...current, testId]);
    }
  };

  const handleNext = () => {
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFormSubmit = (data: ResearchFormData) => {
    console.log('Research created:', data);
    // TODO: Call API to create research
    navigate(`/samples/${sampleId}`);
  };

  const handleCancel = () => {
    navigate(`/samples/${sampleId}`);
  };

  const renderStepIndicator = () => (
    <Flex align="center" justify="center" mb={6}>
      {STEPS.map((step, index) => (
        <Flex key={step.id} align="center">
          <HStack spacing={2}>
            <Circle
              size="32px"
              bg={currentStep > step.id ? 'cyan.500' : 'transparent'}
              border="2px solid"
              borderColor={currentStep >= step.id ? 'cyan.500' : 'gray.300'}
              color={currentStep > step.id ? 'white' : currentStep === step.id ? 'cyan.500' : 'gray.400'}
            >
              {currentStep > step.id ? (
                <CheckIcon boxSize={3} />
              ) : (
                <Text fontSize="sm" fontWeight="medium">
                  {step.id}
                </Text>
              )}
            </Circle>
            <Text
              fontWeight={currentStep === step.id ? 'medium' : 'normal'}
              color={currentStep >= step.id ? 'gray.800' : 'gray.400'}
            >
              {step.title}
            </Text>
          </HStack>
          {index < STEPS.length - 1 && (
            <Box
              w="120px"
              h="2px"
              bg={currentStep > step.id ? 'cyan.500' : 'gray.300'}
              mx={4}
            />
          )}
        </Flex>
      ))}
    </Flex>
  );

  const renderStep1 = () => (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Text fontSize="lg" fontWeight="medium" mb={1}>
          Шаблон и тесты
        </Text>
        <Text color="gray.500" fontSize="sm">
          Выберите шаблон и настройте его под свою задачу
        </Text>
      </Box>

      <FormControl>
        <FormLabel>Шаблон</FormLabel>
        <Select {...register('templateId')} placeholder="Выбрать" maxW="350px">
          <option value="template1">Шаблон питьевой воды</option>
          <option value="template2">Шаблон сточных вод</option>
          <option value="template3">Шаблон природной воды</option>
        </Select>
      </FormControl>

      <FormControl isRequired>
        <FormLabel>Тесты</FormLabel>
        <VStack align="stretch" spacing={3}>
          {MOCK_TESTS.map((test) => (
            <Checkbox
              key={test.id}
              isChecked={selectedTests?.includes(test.id)}
              onChange={() => handleTestToggle(test.id)}
            >
              {test.name}
            </Checkbox>
          ))}
        </VStack>
      </FormControl>
    </VStack>
  );

  const renderStep2 = () => (
    <VStack align="stretch" spacing={6}>
      <Box>
        <Text fontSize="lg" fontWeight="medium" mb={1}>
          Об исследовании
        </Text>
        <Text color="gray.500" fontSize="sm">
          Укажите основную информацию об исследовании
        </Text>
      </Box>

      <FormControl isRequired>
        <FormLabel>Название</FormLabel>
        <Input
          {...register('researchName', { required: true })}
          placeholder="Название исследования"
        />
      </FormControl>

      <FormControl>
        <FormLabel>Шаблон</FormLabel>
        <Select {...register('templateId')} placeholder="Выбрать" maxW="350px">
          <option value="template1">Шаблон питьевой воды</option>
          <option value="template2">Шаблон сточных вод</option>
          <option value="template3">Шаблон природной воды</option>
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
          <Input {...register('researchEndDate')} type="datetime-local" />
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
    </VStack>
  );

  const renderStep3 = () => {
    const formData = watch();
    const selectedTestNames = MOCK_TESTS
      .filter((t) => formData.selectedTests?.includes(t.id))
      .map((t) => t.name);

    return (
      <VStack align="stretch" spacing={6}>
        <Box>
          <Text fontSize="lg" fontWeight="medium" mb={1}>
            Подтверждение
          </Text>
          <Text color="gray.500" fontSize="sm">
            Проверьте данные перед созданием исследования
          </Text>
        </Box>

        <VStack align="stretch" spacing={3} bg="gray.50" p={4} borderRadius="md">
          <HStack justify="space-between">
            <Text color="gray.600">Название:</Text>
            <Text fontWeight="medium">{formData.researchName || '—'}</Text>
          </HStack>
          <HStack justify="space-between">
            <Text color="gray.600">Начало:</Text>
            <Text fontWeight="medium">
              {formData.researchStartDate
                ? new Date(formData.researchStartDate).toLocaleString('ru-RU')
                : '—'}
            </Text>
          </HStack>
          <HStack justify="space-between">
            <Text color="gray.600">Окончание:</Text>
            <Text fontWeight="medium">
              {formData.researchEndDate
                ? new Date(formData.researchEndDate).toLocaleString('ru-RU')
                : '—'}
            </Text>
          </HStack>
          <HStack justify="space-between" align="flex-start">
            <Text color="gray.600">Тесты:</Text>
            <VStack align="flex-end" spacing={0}>
              {selectedTestNames.length > 0 ? (
                selectedTestNames.map((name) => (
                  <Text key={name} fontWeight="medium">
                    {name}
                  </Text>
                ))
              ) : (
                <Text fontWeight="medium">—</Text>
              )}
            </VStack>
          </HStack>
          {formData.researchDescription && (
            <HStack justify="space-between" align="flex-start">
              <Text color="gray.600">Описание:</Text>
              <Text fontWeight="medium" maxW="300px" textAlign="right">
                {formData.researchDescription}
              </Text>
            </HStack>
          )}
        </VStack>
      </VStack>
    );
  };

  return (
    <Box>
      <AppHeader
        title="Новое исследование"
        onBack={() => navigate(`/samples/${sampleId}`)}
        actions={
          <HStack>
            {currentStep < 3 ? (
              <Button colorScheme="cyan" onClick={handleNext}>
                Далее
              </Button>
            ) : (
              <Button colorScheme="cyan" onClick={handleSubmit(handleFormSubmit)}>
                Создать
              </Button>
            )}
            <Button variant="ghost" onClick={handleCancel}>
              Отмена
            </Button>
          </HStack>
        }
      />

      <ContentCard>
        {renderStepIndicator()}

        <form>
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
        </form>

        {currentStep > 1 && (
          <Button variant="link" mt={4} onClick={handleBack}>
            ← Назад
          </Button>
        )}
      </ContentCard>
    </Box>
  );
};

