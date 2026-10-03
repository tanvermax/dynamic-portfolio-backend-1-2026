// src/modules/product/product.validation.ts
import z from "zod";

export const createProductZodSchema = z.object({
  name: z.string().min(2, "Product name is required"),
  slug: z.string().optional(),
  sku: z.string().min(1, "SKU is required"),
  shortDescription: z.string().optional(),
  description: z.string().optional(),

  categoryId: z.string().min(1, "Category is required"),
  subcategoryId: z.string().min(1, "Subcategory is required"),

  price: z.number().min(0, "Price must be positive"),
  discountPrice: z.number().min(0).optional(),
  unit: z.string().default("piece"),
  moq: z.number().min(1).default(1),
  taxRate: z.number().min(0).max(100).optional(),
  isNegotiable: z.boolean().default(false),

  stock: z.number().min(0).default(50),
  isInStock: z.boolean().default(true),
  leadTime: z.number().optional(),

  images: z.array(z.string()).default([]),
  videoUrl: z.string().optional(),

  specifications: z
    .array(z.object({ key: z.string(), value: z.string() }))
    .optional(),
  tags: z.array(z.string()).optional(),

  weight: z.number().optional(),
  dimensions: z
    .object({
      length: z.number().default(0),
      width: z.number().default(0),
      height: z.number().default(0),
    })
    .optional(),
  unitsPerCarton: z.number().optional(),

  brand: z.string().optional(),
  origin: z.string().optional(),
  sampleAvailable: z.boolean().default(false),
  customizationAvailable: z.boolean().default(false),
  warranty: z.string().optional(),
  availableForRFQ: z.boolean().default(true),

  metaTitle: z.string().optional(),
  metaDescription: z.string().optional(),

  isActive: z.boolean().default(true),
  isFeatured: z.boolean().default(false),
});

// src/modules/product/product.validation.ts

export const updateProductZodSchema = createProductZodSchema
  .partial()
  .extend({
    existingImages: z.string().optional(),  // 🔥 ADD THIS
  });