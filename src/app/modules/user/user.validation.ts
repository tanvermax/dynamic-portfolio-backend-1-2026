import z from "zod";
import { Role } from "./user.interface";

export const createUserZodSchema = z.object({
  name: z
    .string({ message: "Name is required" })
    .min(2, { message: "Name must be at least 2 characters" })
    .max(50, { message: "Name cannot exceed 50 characters" }),

  email: z
    .string({ message: "Email is required" })
    .email({ message: "Invalid email address format" }),

  password: z.string({ message: "Password is required" }),

  role: z
    .nativeEnum(Role, { message: "Invalid role specified" })
    .optional()
    .default(Role.USER),

  phone: z.number().optional(),
  address: z.string().optional(),
  companyName: z.string().optional(),
  binOrTaxId: z.string().optional(),
});

export const updateMeZodSchema = z.object({
  name: z.string().min(2).max(50).optional(),
  phone: z.number().optional(),
  address: z.string().optional(),
  companyName: z.string().optional(),
  binOrTaxId: z.string().optional(),
  picture: z.string().optional(),
});