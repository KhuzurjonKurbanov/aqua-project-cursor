import { Box, Flex, VStack, Link as ChakraLink, Heading } from '@chakra-ui/react';
import { NavLink, Outlet } from 'react-router-dom';

const navLinks = [
  { to: '/samples', label: 'Samples' },
  { to: '/inventories', label: 'Inventories' },
  { to: '/indicators', label: 'Indicators' },
];

export const Layout = () => {
  return (
    <Flex minH="100vh">
      {/* Sidebar */}
      <Box
        as="aside"
        w="240px"
        bg="gray.800"
        color="white"
        p={4}
        position="fixed"
        h="100vh"
        overflowY="auto"
      >
        <Heading size="md" mb={8} color="cyan.400">
          Aqua Project
        </Heading>
        <VStack as="nav" align="stretch" spacing={2}>
          {navLinks.map((link) => (
            <ChakraLink
              key={link.to}
              as={NavLink}
              to={link.to}
              px={4}
              py={2}
              borderRadius="md"
              _hover={{ bg: 'gray.700', textDecoration: 'none' }}
              _activeLink={{ bg: 'cyan.600', color: 'white' }}
            >
              {link.label}
            </ChakraLink>
          ))}
        </VStack>
      </Box>

      {/* Main Content */}
      <Box as="main" ml="240px" flex={1} p={6} bg="gray.50" minH="100vh">
        <Outlet />
      </Box>
    </Flex>
  );
};

