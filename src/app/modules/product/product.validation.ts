import z from "zod";

export const createProductZodSchema = z.object({
  title: z.string({ message: "Product title is required" }).min(3),
  sku: z.string({ message: "SKU is required" }),
  description: z.string({ message: "Description is required" }),
  category: z.string({ message: "Category is required" }),
  subCategory: z.string().optional(),
  brand: z.string().optional(),
  unit: z.string().optional().default("Pcs"),
  price: z.number().positive({ message: "Price must be greater than 0" }),
  stock: z.number().min(0, { message: "Stock cannot be negative" }),
  minOrderQuantity: z.number().min(1).optional().default(1),
  images: z.array(z.string().url({ message: "Image must be a valid URL" })).min(1),
  specifications: z.record(z.string(),z.any()).optional(),
  isFeatured: z.boolean().optional(),
  isAvailable: z.boolean().optional(),
});

export const updateProductZodSchema = createProductZodSchema.partial();