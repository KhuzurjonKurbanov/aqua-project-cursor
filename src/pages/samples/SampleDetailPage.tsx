import {
  Box,
  HStack,
  Flex,
  Spinner,
  Center,
  Text,
  Menu,
  MenuButton,
  MenuList,
  IconButton,
  MenuItem,
  useDisclosure,
  Badge,
} from '@chakra-ui/react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCallback } from 'react';
import { AppHeader } from '@/shared/ui';
import { SelectionCard, type SelectionData } from '@/features/sample-selection';
import { ContractCard, type ContractData } from '@/features/sample-contract';
import { NoteCard, type NoteData } from '@/features/sample-note';
import { ResearchCard, type ResearchData } from '@/features/sample-research';
import { SampleNameEditDialog, type SampleNameData } from '@/features/sample-name';
import { useGetSampleById, useUpdateSample } from '@/entities';
import { ResearchResearchStatusEnum } from '@/shared/api/openapi/models';
import { BsThreeDots } from 'react-icons/bs';

export const SampleDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { data: sample, isLoading, error } = useGetSampleById({ id: id ?? '' });
  const { mutate: updateSample } = useUpdateSample();

  const handleNameUpdate = useCallback((data: SampleNameData) => {
    if (!sample) return;
    updateSample({
      ...sample,
      sample_type: data.sampleType,
    });
  }, [sample, updateSample]);

  const handleBack = useCallback(() => {
    navigate('/samples');
  }, [navigate]);

  const handleSelectionUpdate = useCallback((data: SelectionData) => {
    if (!sample) return;
    updateSample({
      ...sample,
      sample_selection_date: new Date(data.selectionDate),
      sample_delivery_date: new Date(data.deliveryDate),
      selection_purpose: data.purpose as typeof sample.selection_purpose,
    });
  }, [sample, updateSample]);

  const handleContractUpdate = useCallback((data: ContractData) => {
    if (!sample) return;
    updateSample({
      ...sample,
      contract_number: data.contractNumber,
    });
  }, [sample, updateSample]);

  const handleNoteUpdate = useCallback((data: NoteData) => {
    if (!sample) return;
    updateSample({
      ...sample,
      additional_info: data.additionalInfo,
    });
  }, [sample, updateSample]);

  const handleResearchUpdate = useCallback((data: ResearchData) => {
    if (!sample) return;
    updateSample({
      ...sample,
      research: {
        id: data.id,
        research_name: data.researchName,
        research_description: data.researchDescription,
        research_start_date: new Date(data.researchStartDate),
        research_end_date: data.researchEndDate ? new Date(data.researchEndDate) : undefined,
        research_status: data.researchStatus as ResearchResearchStatusEnum,
        indicator_regulatory_documentation: data.indicatorRegulatoryDocumentation,
        employee_id: data.employeeId,
      },
    });
  }, [sample, updateSample]);

  const handleResearchAdd = useCallback(() => {
    navigate(`/samples/${id}/research/add`);
  }, [navigate, id]);

  const handleResearchDelete = useCallback(() => {
    if (!sample) return;
    updateSample({
      ...sample,
      research: undefined,
    });
  }, [sample, updateSample]);
// // Mock data - replace with actual API call
  // const sample = {
  //   id: '6b121bab-a394-4c29-8dd4-9d0fd29da2a1',
  //   created_by: 'tester-lims',
  //   updated_by: 'tester-lims',
  //   created_at: '2025-11-24T11:34:22.597173Z',
  //   updated_at: '2025-12-15T05:58:15.033406Z',
  //   sample_type: 'Вода из скважины',
  //   sample_code: '7744',
  //   sample_selection_date: '2025-11-12T19:00:00Z',
  //   sample_delivery_date: '2025-11-17T19:00:00Z',
  //   contract_number: 'Updated dogovor',
  //   additional_info: 'some desc',
  //   selection_purpose: 'Производственный контроль',
  //   selection_regulatory_documentation: {
  //     dictionary_type: 'SelectionRegulatoryDocumentation',
  //     parent_item_path: '/',
  //     item_key: 'MUK42288411IK',
  //   },
  //   research: {
  //     id: '6b121bab-a394-4c29-8dd4-9d0fd29da2a1',
  //     research_name: '2 показателя',
  //     research_description: '',
  //     research_start_date: '2025-11-17T19:00:00Z',
  //     research_end_date: '2025-11-21T19:00:00Z',
  //     research_status: 'В процессе',
  //     indicator_regulatory_documentation: {
  //       dictionary_type: 'IndicatorRegulatoryDocumentation',
  //       parent_item_path: '/',
  //       item_key: 'SanPin12368521IK',
  //     },
  //     employee_id: '11111111-1111-1111-1111-111111111111',
  //   },
  // };
  if (isLoading) {
    return (
      <Center h="400px">
        <Spinner size="xl" color="cyan.500" />
      </Center>
    );
  }

  if (error) {
    return (
      <Center h="400px">
        <Text color="red.500">Ошибка загрузки данных: {error.message}</Text>
      </Center>
    );
  }

  if (!sample) {
    return (
      <Center h="400px">
        <Text>Проба не найдена</Text>
      </Center>
    );
  }

  const selectionData: SelectionData = {
    methodology: sample.selection_regulatory_documentation?.item_key ?? '',
    purpose: sample.selection_purpose,
    selectionDate: sample.sample_selection_date?.toISOString() ?? '',
    deliveryDate: sample.sample_delivery_date?.toISOString() ?? '',
  };

  const contractData: ContractData = {
    contractNumber: sample.contract_number,
  };

  const noteData: NoteData = {
    additionalInfo: sample.additional_info ?? '',
  };

  const researchData: ResearchData | null = sample.research
    ? {
        id: sample.research.id ?? '',
        researchName: sample.research.research_name,
        researchDescription: sample.research.research_description ?? '',
        researchStartDate: sample.research.research_start_date?.toISOString() ?? '',
        researchEndDate: sample.research.research_end_date?.toISOString() ?? '',
        researchStatus: sample.research.research_status,
        indicatorRegulatoryDocumentation: sample.research.indicator_regulatory_documentation,
        employeeId: sample.research.employee_id,
      }
    : null;

  return (
    <Box>
      <AppHeader
        title={sample.sample_code}
        tags={<Badge colorScheme="gray">{sample.sample_type}</Badge>}
        backTitle="Пробы"
        onBack={handleBack}
        actions={
          <HStack>
              <Menu>
                <MenuButton
                  as={IconButton}
                  icon={<BsThreeDots />}
                  variant="ghost"
                  aria-label="Дополнительные действия"
                />
                <MenuList>
                  <MenuItem onClick={onOpen}>Изменить название</MenuItem>
                </MenuList>
              </Menu>
          </HStack>
        }
      />

      <Flex width="100%" gap={4} flexWrap="wrap">
        <ResearchCard
          data={researchData}
          onUpdate={handleResearchUpdate}
          onAdd={handleResearchAdd}
          onDelete={handleResearchDelete}
        />

        <Flex flexDirection="column" gap={4}>
          <SelectionCard data={selectionData} onUpdate={handleSelectionUpdate} />
          <ContractCard data={contractData} onUpdate={handleContractUpdate} />
          <NoteCard data={noteData} onUpdate={handleNoteUpdate} />
        </Flex>
      </Flex>

      <SampleNameEditDialog
        isOpen={isOpen}
        onClose={onClose}
        currentType={sample.sample_type}
        onSave={handleNameUpdate}
      />
    </Box>
  );         
};
