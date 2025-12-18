import {
  Box,
  Heading,
  Button,
  VStack,
  HStack,
  Text,
  Card,
  CardBody,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from '@chakra-ui/react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRightIcon } from '@chakra-ui/icons';

export const IndicatorDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  // Mock data - replace with actual API call
  const indicator = {
    id,
    name: `Indicator ${id}`,
    methodology: 'Electrochemical Analysis',
    range: '0-14',
    unit: 'pH',
    accuracy: '±0.01',
    equipment: 'pH Meter Model XYZ',
    lastCalibration: '2024-01-05',
    description:
      'Standard methodology for measuring pH levels in water samples using electrochemical sensors.',
  };

  return (
    <Box>
      <Breadcrumb
        spacing="8px"
        separator={<ChevronRightIcon color="gray.500" />}
        mb={4}
      >
        <BreadcrumbItem>
          <BreadcrumbLink as={Link} to="/indicators">
            Indicators
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage>
          <BreadcrumbLink>Indicator {id}</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>

      <HStack justify="space-between" mb={6}>
        <Heading size="lg" color="gray.700">
          {indicator.name}
        </Heading>
        <HStack>
          <Button as={Link} to="/indicators" variant="outline">
            Back
          </Button>
          <Button colorScheme="cyan">Edit</Button>
        </HStack>
      </HStack>

      <Card bg="white" shadow="sm">
        <CardBody>
          <VStack align="stretch" spacing={4}>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Methodology:
              </Text>
              <Badge colorScheme="purple">{indicator.methodology}</Badge>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Range:
              </Text>
              <Text>{indicator.range}</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Unit:
              </Text>
              <Text>{indicator.unit}</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Accuracy:
              </Text>
              <Text>{indicator.accuracy}</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Equipment:
              </Text>
              <Text>{indicator.equipment}</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Last Calibration:
              </Text>
              <Text>{indicator.lastCalibration}</Text>
            </HStack>
            <Box>
              <Text fontWeight="bold" mb={2}>
                Description:
              </Text>
              <Text color="gray.600">{indicator.description}</Text>
            </Box>
          </VStack>
        </CardBody>
      </Card>
    </Box>
  );
};

