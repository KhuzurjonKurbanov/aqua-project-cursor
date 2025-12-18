import { Box, Button, Heading, Text, VStack } from '@chakra-ui/react';
import { useNavigate, useRouteError, isRouteErrorResponse } from 'react-router-dom';

export const ErrorPage = () => {
  const error = useRouteError();
  const navigate = useNavigate();

  const getErrorMessage = () => {
    if (isRouteErrorResponse(error)) {
      if (error.status === 404) {
        return 'Страница не найдена';
      }
      return error.statusText || 'Произошла ошибка';
    }
    if (error instanceof Error) {
      return error.message;
    }
    return 'Произошла неизвестная ошибка';
  };

  const getErrorStatus = () => {
    if (isRouteErrorResponse(error)) {
      return error.status;
    }
    return 500;
  };

  return (
    <Box
      minH="100vh"
      display="flex"
      alignItems="center"
      justifyContent="center"
      bg="gray.50"
      p={4}
    >
      <VStack spacing={6} textAlign="center">
        <Heading size="4xl" color="gray.300">
          {getErrorStatus()}
        </Heading>
        <Heading size="lg" color="gray.700">
          {getErrorMessage()}
        </Heading>
        <Text color="gray.500">
          Попробуйте вернуться на главную страницу
        </Text>
        <Button colorScheme="blue" onClick={() => navigate('/')}>
          На главную
        </Button>
      </VStack>
    </Box>
  );
};

