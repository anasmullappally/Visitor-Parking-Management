import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/env.js";
import {
  createUser,
  findUserByEmail,
} from "../repositories/user.repository.js";
import { getAllVisitorsForExport } from "../repositories/visitor.repository.js";

export const signupUseCase = async ({ email, password }) => {
  const existingUser = await findUserByEmail(email);

  if (existingUser) {
    throw new Error("User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await createUser({
    email,
    password: hashedPassword,
  });

  return { id: user.id, email: user.email, createdAt: user.createdAt };
};

export const loginUseCase = async ({ email, password }) => {
  const user = await findUserByEmail(email);

  if (!user) {
    throw new Error("Invalid email or password");
  }

  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    throw new Error("Invalid email or password");
  }

  const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, {
    expiresIn: "1d",
  });

  return {
    token,
  };
};

export const exportVisitorsExcelUseCase = async () => {
  return getAllVisitorsForExport();
};
