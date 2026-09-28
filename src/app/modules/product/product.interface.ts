// src/modules/product/product.interface.ts
import { Types } from "mongoose";

export interface IProduct {
  _id?: Types.ObjectId;
  name: string;
  slug: string;
  sku: string;
  shortDescription?: string;
  description?: string;

  // 🔥 Categories
  categoryId: Types.ObjectId;
  subcategoryId: Types.ObjectId;

  // 🔥 Pricing
  price: number;
  discountPrice?: number;
  unit: string;
  moq: number;
  taxRate?: number;
  isNegotiable?: boolean;

  // 🔥 Stock
  stock: number;
  isInStock: boolean;
  leadTime?: number;

  // 🔥 Media
  images: string[];
  videoUrl?: string;

  // 🔥 Specifications & Tags
  specifications?: { key: string; value: string }[];
  tags?: string[];

  // 🔥 Shipping
  weight?: number;
  dimensions?: { length: number; width: number; height: number };
  unitsPerCarton?: number;

  // 🔥 B2B Specific
  brand?: string;
  origin?: string;
  sampleAvailable?: boolean;
  customizationAvailable?: boolean;
  warranty?: string;
  availableForRFQ: boolean;

  // 🔥 SEO
  metaTitle?: string;
  metaDescription?: string;

  // 🔥 Status
  isActive: boolean;
  isFeatured: boolean;
  isDeleted: boolean;
  views?: number;

  createdAt?: Date;
  updatedAt?: Date;
}