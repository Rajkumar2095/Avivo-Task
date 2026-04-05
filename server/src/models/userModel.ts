import { pool } from "../config/db";
import { RowDataPacket } from "mysql2";

// Type
export interface User extends RowDataPacket {
  id: number;
  name: string;
  email: string;
  company: string;
  role: string;
  country: string;
}

// Get all users
export const getAllUsers = async (): Promise<User[]> => {
  const [rows] = await pool.query<User[]>("SELECT * FROM users");
  return rows;
};

// Create user
export const createUser = async (user: Omit<User, "id">) => {
  const { name, email, company, role, country } = user;

  const [result]: any = await pool.query(
    "INSERT INTO users (name, email, company, role, country) VALUES (?, ?, ?, ?, ?)",
    [name, email, company, role, country]
  );

  return { id: result.insertId, ...user };
};