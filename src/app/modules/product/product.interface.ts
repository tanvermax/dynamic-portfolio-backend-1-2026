import { Model, Types } from "mongoose";

export interface IBulkDiscount {
  minQuantity: number;
  discountPercentage: number;
}

export interface IProduct {
  _id?: Types.ObjectId;
  title: string;
  slug: string;
  sku: string; // Stock Keeping Unit (Unique Industrial ID)
  description: string;
  category: string; // e.g., "Safety Gear", "Raw Materials", "Heavy Machinery"
  subCategory?: string;
  brand?: string;
  unit: string; // e.g., "Pcs", "Kg", "Meter", "Box", "Ton"
  price: number;
  stock: number;
  minOrderQuantity: number; // Minimum Quantity for B2B Order
  bulkDiscounts?: IBulkDiscount[];
  images: string[];
  specifications?: Record<string, string>; // Dynamic key-value pairs (e.g. Voltage, Weight, Material)
  isFeatured?: boolean;
  isAvailable?: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export type ProductModel = Model<IProduct, Record<string, unknown>>;