import { 
  ChakraProvider, 
  Box, 
  Table, 
  Flex, 
  Heading, 
  Spinner, 
  Container, 
  IconButton,
  defaultSystem 
} from '@chakra-ui/react';
import { LuRotateCw } from "react-icons/lu";

// Hooks & Components
import { useUsers } from './hooks/useUsers';
import SearchBar from './components/SearchBar';
import UserForm from './components/UserForm';
import UserCard from './components/UserCard';

function App() {
  const { 
    users, 
    loading, 
    searchTerm, 
    setSearchTerm, 
    fetchUsers, 
    addUser, 
    deleteUser 
  } = useUsers();

  return (
    <ChakraProvider value={defaultSystem}>
      <Container maxW="container.xl" py={10}>
        <Flex justify="space-between" align="center" mb={8}>
          <Heading size="lg" color="teal.600">
            User Management System
          </Heading>
          <Flex gap={3}>
            <IconButton 
              aria-label="Refresh List"
              onClick={fetchUsers} 
              loading={loading}
            >
              <LuRotateCw />
            </IconButton>
            <UserForm onAddUser={addUser} />
          </Flex>
        </Flex>

        <Box mb={8}>
          <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        </Box>

        {loading ? (
          <Flex justify="center" py={20}>
            <Spinner size="xl" color="teal.500" />
          </Flex>
        ) : (
          <Box 
            overflowX="auto" 
            boxShadow="sm" 
            borderWidth="1px" 
            borderColor="gray.200" 
            borderRadius="md"
          >
            {/* "simple" is now "line" in v3 */}
            <Table.Root variant="line" size="md">
              <Table.Header bg="gray.50">
                <Table.Row>
                  <Table.ColumnHeader>Name</Table.ColumnHeader>
                  <Table.ColumnHeader>Company</Table.ColumnHeader>
                  <Table.ColumnHeader>Role</Table.ColumnHeader>
                  <Table.ColumnHeader>Country</Table.ColumnHeader>
                  <Table.ColumnHeader textAlign="right">Actions</Table.ColumnHeader>
                </Table.Row>
              </Table.Header>

              <Table.Body>
                {users.length > 0 ? (
                  users.map((user) => (
                    <UserCard 
                      key={user.id} 
                      user={user} 
                      onDelete={deleteUser} 
                    />
                  ))
                ) : (
                  <Table.Row>
                    <Table.Cell colSpan={5} textAlign="center" py={10}>
                      No users found.
                    </Table.Cell>
                  </Table.Row>
                )}
              </Table.Body>
            </Table.Root>
          </Box>
        )}
      </Container>
    </ChakraProvider>
  );
}

export default App;