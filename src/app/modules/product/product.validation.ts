// src/modules/product/product.validation.ts
import z from "zod";

export const createProductZodSchema = z.object({
  body: z.object({
    name: z.string().min(2, "Product name is required"),
    slug: z.string().optional(),
    sku: z.string().optional(),
    description: z.string().optional(),
    shortDescription: z.string().optional(),
    
    // 🔥 Category refs
    categoryId: z.string().min(1, "Category is required"),
    subcategoryId: z.string().min(1, "Subcategory is required"),
    
    price: z.number().min(0, "Price must be positive"),
    discountPrice: z.number().min(0).optional(),
    unit: z.string().optional(),
    moq: z.number().optional(),
    
    stock: z.number().min(0).optional().default(0),
    isInStock: z.boolean().optional().default(true),
    isFeatured: z.boolean().optional().default(false),
    
    images: z.array(z.string()).optional(),
    specifications: z
      .array(
        z.object({
          key: z.string(),
          value: z.string(),
        })
      )
      .optional(),
    tags: z.array(z.string()).optional(),
    
    brand: z.string().optional(),
    origin: z.string().optional(),
    isActive: z.boolean().optional().default(true),
  }),
});

export const updateProductZodSchema = z.object({
  body: z.object({
    name: z.string().min(2).optional(),
    slug: z.string().optional(),
    sku: z.string().optional(),
    description: z.string().optional(),
    shortDescription: z.string().optional(),
    categoryId: z.string().optional(),
    subcategoryId: z.string().optional(),
    price: z.number().min(0).optional(),
    discountPrice: z.number().min(0).optional(),
    unit: z.string().optional(),
    moq: z.number().optional(),
    stock: z.number().min(0).optional(),
    isInStock: z.boolean().optional(),
    isFeatured: z.boolean().optional(),
    images: z.array(z.string()).optional(),
    specifications: z
      .array(
        z.object({
          key: z.string(),
          value: z.string(),
        })
      )
      .optional(),
    tags: z.array(z.string()).optional(),
    brand: z.string().optional(),
    origin: z.string().optional(),
    isActive: z.boolean().optional(),
  }),
});