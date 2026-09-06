import { Schema, model } from "mongoose";
import { IBulkDiscount, IProduct, ProductModel } from "./product.interface";

const bulkDiscountSchema = new Schema<IBulkDiscount>(
  {
    minQuantity: { type: Number, required: true },
    discountPercentage: { type: Number, required: true },
  },
  { _id: false }
);

const productSchema = new Schema<IProduct, ProductModel>(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, index: true },
    sku: { type: String, required: true, unique: true, uppercase: true, trim: true, index: true },
    description: { type: String, required: true },
    category: { type: String, required: true, index: true },
    subCategory: { type: String, index: true },
    brand: { type: String, default: "SolveX Standard" },
    unit: { type: String, required: true, default: "Pcs" },
    price: { type: Number, required: true, min: 0 },
    stock: { type: Number, required: true, min: 0, default: 0 },
    minOrderQuantity: { type: Number, default: 1 },
    bulkDiscounts: [bulkDiscountSchema],
    images: [{ type: String, required: true }],
    specifications: { type: Map, of: String },
    isFeatured: { type: Boolean, default: false },
    isAvailable: { type: Boolean, default: true },
  },
  {
    timestamps: true,
  }
);

// Fast Search Text Index
productSchema.index({ title: "text", category: "text", brand: "text", sku: "text" });

export const Product = model<IProduct, ProductModel>("Product", productSchema);