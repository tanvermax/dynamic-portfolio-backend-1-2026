// src/modules/product/product.interface.ts
import { Types } from "mongoose";

export interface IProduct {
  _id?: Types.ObjectId;
  name: string;
  slug: string;
  sku?: string;
  description?: string;
  shortDescription?: string;
  
  // 🔥 NEW: Category References
  categoryId: Types.ObjectId;      // Main Category
  subcategoryId: Types.ObjectId;   // Sub Category
  
  price: number;
  discountPrice?: number;
  unit?: string;
  moq?: number;                    // Minimum Order Quantity
  
  stock: number;
  isInStock: boolean;
  isFeatured: boolean;
  
  images: string[];
  specifications?: { key: string; value: string }[];
  tags?: string[];
  
  brand?: string;
  origin?: string;
  
  isActive: boolean;
  isDeleted: boolean;
  
  createdAt?: Date;
  updatedAt?: Date;
}