import { Box, type BoxProps } from '@chakra-ui/react';
import { type ReactNode } from 'react';

export interface ContentCardProps extends Omit<BoxProps, 'children'> {
  /** Card content */
  children: ReactNode;
}

export const ContentCard = ({ children, ...rest }: ContentCardProps) => {
  return (
    <Box
      bg="white"
      borderRadius="md"
      borderWidth={1}
      borderColor="gray.200"
      p={4}
      {...rest}
    >
      {children}
    </Box>
  );
};

