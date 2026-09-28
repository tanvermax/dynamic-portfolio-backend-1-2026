// src/modules/category/category.validation.ts
import z from "zod";

export const createCategoryZodSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Name is required"),
    slug: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    icon: z.string().optional(),
    order: z.number().optional().default(0),
    isActive: z.boolean().optional().default(true),
  }),
});

export const updateCategoryZodSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    slug: z.string().optional(),
    description: z.string().optional(),
    image: z.string().optional(),
    icon: z.string().optional(),
    order: z.number().optional(),
    isActive: z.boolean().optional(),
  }),
});