import { useEffect } from 'react';
import { Center, Spinner, Text, VStack } from '@chakra-ui/react';
import * as Setting from '@/casdoor-settings';

export const AuthCallback = () => {
  useEffect(() => {
    Setting.CasdoorSDK.exchangeForAccessToken().then((res) => {
      Setting.setToken(res.access_token);
      Setting.goToLink('/');
    });
  }, []);

  return (
    <Center h="100vh">
      <VStack spacing={4}>
        <Spinner size="xl" color="blue.500" />
        <Text color="gray.500">Вход в систему...</Text>
      </VStack>
    </Center>
  );
};

