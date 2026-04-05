import { Input, Group, InputElement } from "@chakra-ui/react";
import { LuSearch } from "react-icons/lu";
// Fixed: Use type-only import for ChangeEvent
import type { ChangeEvent } from "react";

interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

const SearchBar = ({ searchTerm, setSearchTerm }: SearchBarProps) => {
  return (
    <Group width="full" maxW="400px" attached>
      <InputElement pointerEvents="none" color="fg.muted" ps="3">
        <LuSearch />
      </InputElement>
      <Input
        ps="10" // Padding-start to ensure text doesn't overlap the icon
        placeholder="Filter by name, company, role..."
        value={searchTerm}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
      />
    </Group>
  );
};

export default SearchBar;