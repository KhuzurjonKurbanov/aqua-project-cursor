import {
  Box,
  Heading,
  Button,
  Table,
  Thead,
  Tbody,
  Tr,
  Th,
  Td,
  TableContainer,
  HStack,
  Text,
  Badge,
} from '@chakra-ui/react';
import { Link } from 'react-router-dom';

export const InventoriesPage = () => {
  // Mock data - replace with actual API call
  const inventories = [
    { id: 1, name: 'Inventory A', quantity: 100, category: 'Chemicals', status: 'In Stock' },
    { id: 2, name: 'Inventory B', quantity: 25, category: 'Equipment', status: 'Low Stock' },
    { id: 3, name: 'Inventory C', quantity: 0, category: 'Supplies', status: 'Out of Stock' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'In Stock':
        return 'green';
      case 'Low Stock':
        return 'yellow';
      case 'Out of Stock':
        return 'red';
      default:
        return 'gray';
    }
  };

  return (
    <Box>
      <HStack justify="space-between" mb={6}>
        <Heading size="lg" color="gray.700">
          Inventories
        </Heading>
        <Button as={Link} to="/inventories/add" colorScheme="cyan">
          Add Inventory
        </Button>
      </HStack>

      <TableContainer bg="white" borderRadius="lg" shadow="sm">
        <Table variant="simple">
          <Thead bg="gray.100">
            <Tr>
              <Th>ID</Th>
              <Th>Name</Th>
              <Th>Category</Th>
              <Th isNumeric>Quantity</Th>
              <Th>Status</Th>
              <Th>Actions</Th>
            </Tr>
          </Thead>
          <Tbody>
            {inventories.map((item) => (
              <Tr key={item.id} _hover={{ bg: 'gray.50' }}>
                <Td>{item.id}</Td>
                <Td>
                  <Text fontWeight="medium">{item.name}</Text>
                </Td>
                <Td>{item.category}</Td>
                <Td isNumeric>{item.quantity}</Td>
                <Td>
                  <Badge colorScheme={getStatusColor(item.status)}>
                    {item.status}
                  </Badge>
                </Td>
                <Td>
                  <Button
                    as={Link}
                    to={`/inventories/${item.id}`}
                    size="sm"
                    variant="outline"
                    colorScheme="cyan"
                  >
                    View
                  </Button>
                </Td>
              </Tr>
            ))}
          </Tbody>
        </Table>
      </TableContainer>
    </Box>
  );
};

