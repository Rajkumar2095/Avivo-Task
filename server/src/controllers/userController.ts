import { Request, Response } from "express";
import * as userModel from "../models/userModel";

// GET /users
export const getUsers = async (req: Request, res: Response) => {
  try {
    const users = await userModel.getAllUsers();
    res.status(200).json(users);
  } catch (error: any) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to fetch users" });
  }
};

// POST /users
export const addUser = async (req: Request, res: Response) => {
  try {
    const user = await userModel.createUser(req.body);
    res.status(201).json(user);
  } catch (error: any) {
    console.error(error.message);
    res.status(500).json({ error: "Failed to create user" });
  }
};