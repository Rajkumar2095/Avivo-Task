import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';

export interface User {
  id: number;
  name: string;
  company: string;
  role: string;
  country: string;
}

interface Userdata {
    id: number;
    firstName: string;
    lastName: string;
    company: {
        name: string;
        title: string;
    };
    address: {
        country: string;
    };
}

export const useUsers = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      // Fetching from DummyJSON
      const { data } = await axios.get('https://dummyjson.com/users');
      
      const formatted: User[] = data.users.map((u: Userdata) => ({
        id: u.id,
        name: `${u.firstName} ${u.lastName}`,
        // DummyJSON uses company.name and company.title
        company: u.company?.name || "N/A",
        role: u.company?.title || "Staff", 
        country: u.address?.country || "USA"
      }));
      
      setUsers(formatted);
    } catch (error) {
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const addUser = () => {
    const newUser = {
      id: Date.now(),
      name: "Jane Doe (New)",
      company: "Tech Innovations",
      role: "Lead Designer",
      country: "Canada"
    };
    setUsers(prev => [newUser, ...prev]);
  };

  const deleteUser = (id: number) => {
    setUsers(prev => prev.filter(user => user.id !== id));
  };

  // Improved filtering logic
  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return { 
    users: filteredUsers, 
    loading, 
    searchTerm, 
    setSearchTerm, 
    fetchUsers, 
    addUser, 
    deleteUser 
  };
};