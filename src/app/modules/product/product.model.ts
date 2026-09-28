// src/modules/product/product.model.ts
import { Schema, model } from "mongoose";
import { IProduct } from "./product.interface";

const specificationSchema = new Schema(
  {
    key: { type: String, required: true },
    value: { type: String, required: true },
  },
  { _id: false }
);

const productSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    sku: {
      type: String,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    shortDescription: {
      type: String,
      trim: true,
    },
    
    // 🔥 NEW: Category References
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: [true, "Category is required"],
    },
    subcategoryId: {
      type: Schema.Types.ObjectId,
      ref: "Subcategory",
      required: [true, "Subcategory is required"],
    },
    
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    discountPrice: {
      type: Number,
      min: 0,
    },
    unit: {
      type: String,
      default: "piece",
    },
    moq: {
      type: Number,
      default: 1,
    },
    
    stock: {
      type: Number,
      default: 0,
      min: 0,
    },
    isInStock: {
      type: Boolean,
      default: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    
    images: {
      type: [String],
      default: [],
    },
    specifications: {
      type: [specificationSchema],
      default: [],
    },
    tags: {
      type: [String],
      default: [],
    },
    
    brand: String,
    origin: String,
    
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// 🔥 Auto-generate slug
productSchema.pre("validate", function (next) {
  if (this.name && !this.slug) {
    this.slug =
      this.name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") +
      "-" +
      Math.random().toString(36).substring(2, 6);
  }
  next();
});

// 🔥 Indexes
productSchema.index({ categoryId: 1, isActive: 1 });
productSchema.index({ subcategoryId: 1, isActive: 1 });
productSchema.index({ name: "text", description: "text" });
productSchema.index({ price: 1 });

export const Product = model<IProduct>("Product", productSchema);