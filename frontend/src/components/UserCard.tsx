import { Table, IconButton, Badge, Text } from '@chakra-ui/react';
import { LuTrash2 } from 'react-icons/lu'; // v3 preferred icon library

interface UserCardProps {
  user: any;
  onDelete: (id: number) => void;
}

const UserCard = ({ user, onDelete }: UserCardProps) => {
  return (
    <Table.Row 
      _hover={{ bg: "gray.100/50" }} // Updated syntax for alpha-transparency
      transition="background 0.2s"
    >
      <Table.Cell>
        <Text fontWeight="bold">{user.name}</Text>
      </Table.Cell>
      
      <Table.Cell>{user.company}</Table.Cell>
      
      <Table.Cell>
        {/* In v3, colorScheme is replaced by colorPalette */}
        <Badge colorPalette="purple" variant="subtle">
          {user.role}
        </Badge>
      </Table.Cell>
      
      <Table.Cell>{user.country}</Table.Cell>
      
      <Table.Cell textAlign="right">
        <IconButton
          aria-label="Delete user"
          variant="ghost"
          size="sm"
          colorPalette="red"
          onClick={() => onDelete(user.id)}
        >
          <LuTrash2 />
        </IconButton>
      </Table.Cell>
    </Table.Row>
  );
};

export default UserCard;