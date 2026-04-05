import { Button } from "@chakra-ui/react";
import { LuUserPlus } from "react-icons/lu";

interface UserFormProps {
  onAddUser: () => void;
}

const UserForm = ({ onAddUser }: UserFormProps) => {
  return (
    <Button 
      colorPalette="teal" 
      variant="solid" 
      onClick={onAddUser}
      display="inline-flex"
      alignItems="center"
      gap="2" // This creates the spacing between the icon and text
    >
      <LuUserPlus size="18" />
      Add Static User
    </Button>
  );
};

export default UserForm;