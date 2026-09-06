import z from "zod";
import { SlaPriority } from "./quotation.interface";

export const createQuotationZodSchema = z.object({
  companyName: z.string({ message: "Company name is required" }),
  contactPerson: z.string({ message: "Contact person name is required" }),
  email: z.string().email({ message: "Valid email is required" }),
  phone: z.string({ message: "Phone number is required" }),
  items: z.array(
    z.object({
      productTitle: z.string(),
      quantity: z.number().positive(),
      unit: z.string().optional(),
    })
  ).min(1, { message: "At least one item is required for quotation" }),
  priority: z.nativeEnum(SlaPriority).optional(),
});