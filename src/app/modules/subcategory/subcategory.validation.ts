// src/modules/subcategory/subcategory.validation.ts
import z from "zod";

export const createSubcategoryZodSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Name is required"),
    slug: z.string().optional(),
    categoryId: z.string().min(1, "Parent category is required"),
    description: z.string().optional(),
    order: z.number().optional().default(0),
    isActive: z.boolean().optional().default(true),
  }),
});

export const updateSubcategoryZodSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    slug: z.string().optional(),
    categoryId: z.string().optional(),
    description: z.string().optional(),
    order: z.number().optional(),
    isActive: z.boolean().optional(),
  }),
});