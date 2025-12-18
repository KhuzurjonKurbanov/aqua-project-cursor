import {
  Avatar,
  Box,
  Flex,
  HStack,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  Menu,
  MenuButton,
  MenuItem,
  MenuList,
  Text,
} from '@chakra-ui/react';
import { ChevronLeftIcon, SearchIcon } from '@chakra-ui/icons';
import { type ChangeEvent, type KeyboardEvent, type ReactNode } from 'react';
import { useAuth } from '@/shared/hooks';

export interface AppHeaderAction {
  id: string;
  label: string;
  onClick: () => void;
  isDestructive?: boolean;
}

export interface AppHeaderProps {
  title: string;
  subtitle?: string;
  backTitle?: string;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onSearchSubmit?: (value: string) => void;
  onBack?: () => void;
  avatarName?: string;
  tags?: ReactNode;
  actions?: AppHeaderAction[] | ReactNode;
}

export const AppHeader = ({
  title,
  subtitle,
  backTitle,
  searchValue = '',
  onSearchChange,
  onSearchSubmit,
  onBack,
  avatarName = 'User',
  tags,
  actions,
}: AppHeaderProps) => {
  const {  onLogout } = useAuth();
  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    onSearchChange?.(e.target.value);
  };

  const handleSearchKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      onSearchSubmit?.(searchValue);
    }
  };

  return (
    <Box bg="gray.50">
      {/* Search + Avatar */}
      <Flex py={3} align="center" justify="space-between">
        <InputGroup flex={1} maxW="800px" h="40px">
          <InputLeftElement pointerEvents="none" h="40px">
            <SearchIcon color="gray.400" />
          </InputLeftElement>
          <Input
            placeholder="Найти"
            value={searchValue}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
            h="40px"
            bg="white"
            borderColor="gray.300"
          />
        </InputGroup>

        <Menu>
          <MenuButton>
            <Avatar name={avatarName} size="sm" bg="blue.400" cursor="pointer" />
          </MenuButton>
          <MenuList>
            <MenuItem onClick={onLogout}>Выйти</MenuItem>
          </MenuList>
        </Menu>
      </Flex>

      {/* Back Row */}
      {backTitle && onBack && (
        <Flex
          px={6}
          py={2}
          align="center"
          gap={1}
          cursor="pointer"
          onClick={onBack}
          color="gray.500"
          _hover={{ color: 'gray.700' }}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => e.key === 'Enter' && onBack()}
        >
          <ChevronLeftIcon boxSize={4} />
          <Text fontSize="sm">{backTitle}</Text>
        </Flex>
      )}

      {/* Title Row */}
      <Flex px={6} py={3} align="center" gap={3}>
        <HStack spacing={2} flex={1}>
          <Text fontSize="xl" fontWeight="bold" color="gray.900">
            {title}
          </Text>
          {subtitle && (
            <Text fontSize="sm" color="gray.500">
              {subtitle}
            </Text>
          )}
        </HStack>

        {tags && <HStack spacing={2}>{tags}</HStack>}

        {actions && (
          Array.isArray(actions) && actions.length > 0 ? (
            <Menu>
              <MenuButton
                as={IconButton}
                aria-label="Actions"
                icon={<ThreeDotsIcon />}
                variant="ghost"
                size="sm"
              />
              <MenuList>
                {actions.map((action) => (
                  <MenuItem
                    key={action.id}
                    onClick={action.onClick}
                    color={action.isDestructive ? 'red.500' : undefined}
                  >
                    {action.label}
                  </MenuItem>
                ))}
              </MenuList>
            </Menu>
          ) : !Array.isArray(actions) && actions
        )}
      </Flex>
    </Box>
  );
};

const ThreeDotsIcon = () => (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor">
    <circle cx="4" cy="10" r="1.5" />
    <circle cx="10" cy="10" r="1.5" />
    <circle cx="16" cy="10" r="1.5" />
  </svg>
);
