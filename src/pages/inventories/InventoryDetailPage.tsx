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

export const InventoryDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  // Mock data - replace with actual API call
  const inventory = {
    id,
    name: `Inventory Item ${id}`,
    quantity: 50,
    category: 'Chemicals',
    status: 'In Stock',
    location: 'Warehouse A - Shelf 3',
    supplier: 'ChemSupply Inc.',
    lastRestocked: '2024-01-10',
    description: 'High-quality laboratory chemical compound.',
  };

  return (
    <Box>
      <Breadcrumb
        spacing="8px"
        separator={<ChevronRightIcon color="gray.500" />}
        mb={4}
      >
        <BreadcrumbItem>
          <BreadcrumbLink as={Link} to="/inventories">
            Inventories
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem isCurrentPage>
          <BreadcrumbLink>Inventory {id}</BreadcrumbLink>
        </BreadcrumbItem>
      </Breadcrumb>

      <HStack justify="space-between" mb={6}>
        <Heading size="lg" color="gray.700">
          {inventory.name}
        </Heading>
        <HStack>
          <Button as={Link} to="/inventories" variant="outline">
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
                Status:
              </Text>
              <Badge colorScheme="green">{inventory.status}</Badge>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Quantity:
              </Text>
              <Text>{inventory.quantity} units</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Category:
              </Text>
              <Text>{inventory.category}</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Location:
              </Text>
              <Text>{inventory.location}</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Supplier:
              </Text>
              <Text>{inventory.supplier}</Text>
            </HStack>
            <HStack>
              <Text fontWeight="bold" w="150px">
                Last Restocked:
              </Text>
              <Text>{inventory.lastRestocked}</Text>
            </HStack>
            <Box>
              <Text fontWeight="bold" mb={2}>
                Description:
              </Text>
              <Text color="gray.600">{inventory.description}</Text>
            </Box>
          </VStack>
        </CardBody>
      </Card>
    </Box>
  );
};

