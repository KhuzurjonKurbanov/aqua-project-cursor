import {
  Box,
  Heading,
  Button,
  VStack,
  HStack,
  FormControl,
  FormLabel,
  Input,
  Textarea,
  Select,
  Card,
  CardBody,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
} from '@chakra-ui/react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRightIcon } from '@chakra-ui/icons';
import { useState } from 'react';

export const IndicatorAddPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    methodology: '',
    rangeMin: '',
    rangeMax: '',
    unit: '',
    accuracy: '',
    equipment: '',
    description: '',
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: API call to create indicator
    console.log('Creating indicator:', formData);
    navigate('/indicators');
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
          <BreadcrumbLink>Add New</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>

      <HStack justify="space-between" mb={6}>
        <Heading size="lg" color="gray.700">
          Add New Indicator
        </Heading>
      </HStack>

      <Card bg="white" shadow="sm">
        <CardBody>
          <form onSubmit={handleSubmit}>
            <VStack spacing={4} align="stretch">
              <FormControl isRequired>
                <FormLabel>Indicator Name</FormLabel>
                <Input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter indicator name"
                />
              </FormControl>

              <FormControl>
                <FormLabel>Methodology</FormLabel>
                <Select
                  name="methodology"
                  value={formData.methodology}
                  onChange={handleChange}
                  placeholder="Select methodology"
                >
                  <option value="electrochemical">Electrochemical</option>
                  <option value="spectrophotometric">Spectrophotometric</option>
                  <option value="thermometric">Thermometric</option>
                  <option value="nephelometric">Nephelometric</option>
                  <option value="gravimetric">Gravimetric</option>
                </Select>
              </FormControl>

              <HStack>
                <FormControl>
                  <FormLabel>Range Min</FormLabel>
                  <Input
                    name="rangeMin"
                    value={formData.rangeMin}
                    onChange={handleChange}
                    placeholder="Min value"
                  />
                </FormControl>
                <FormControl>
                  <FormLabel>Range Max</FormLabel>
                  <Input
                    name="rangeMax"
                    value={formData.rangeMax}
                    onChange={handleChange}
                    placeholder="Max value"
                  />
                </FormControl>
              </HStack>

              <HStack>
                <FormControl>
                  <FormLabel>Unit</FormLabel>
                  <Input
                    name="unit"
                    value={formData.unit}
                    onChange={handleChange}
                    placeholder="e.g., pH, °C, NTU"
                  />
                </FormControl>
                <FormControl>
                  <FormLabel>Accuracy</FormLabel>
                  <Input
                    name="accuracy"
                    value={formData.accuracy}
                    onChange={handleChange}
                    placeholder="e.g., ±0.01"
                  />
                </FormControl>
              </HStack>

              <FormControl>
                <FormLabel>Equipment</FormLabel>
                <Input
                  name="equipment"
                  value={formData.equipment}
                  onChange={handleChange}
                  placeholder="Enter required equipment"
                />
              </FormControl>

              <FormControl>
                <FormLabel>Description</FormLabel>
                <Textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Enter methodology description"
                  rows={4}
                />
              </FormControl>

              <HStack justify="flex-end" pt={4}>
                <Button as={Link} to="/indicators" variant="outline">
                  Cancel
                </Button>
                <Button type="submit" colorScheme="cyan">
                  Create Indicator
                </Button>
              </HStack>
            </VStack>
          </form>
        </CardBody>
      </Card>
    </Box>
  );
};

