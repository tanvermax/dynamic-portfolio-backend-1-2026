"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
// src/modules/product/product.model.ts
const mongoose_1 = require("mongoose");
const specificationSchema = new mongoose_1.Schema({
    key: { type: String, required: true },
    value: { type: String, required: true },
}, { _id: false });
const dimensionSchema = new mongoose_1.Schema({
    length: { type: Number, default: 0 },
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 },
}, { _id: false });
const productSchema = new mongoose_1.Schema({
    // Basic Info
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
        required: [true, "SKU is required"],
        trim: true,
        unique: true,
    },
    shortDescription: { type: String, trim: true },
    description: { type: String, trim: true },
    // Categories
    categoryId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Category",
        required: [true, "Category is required"],
    },
    subcategoryId: {
        type: mongoose_1.Schema.Types.ObjectId,
        ref: "Subcategory",
        required: [true, "Subcategory is required"],
    },
    // Pricing
    price: { type: Number, required: true, min: 0 },
    discountPrice: { type: Number, min: 0 },
    unit: { type: String, default: "piece" },
    moq: { type: Number, default: 1, min: 1 },
    taxRate: { type: Number, default: 0, min: 0, max: 100 },
    isNegotiable: { type: Boolean, default: false },
    // Stock
    stock: { type: Number, default: 0, min: 0 },
    isInStock: { type: Boolean, default: true },
    leadTime: { type: Number, default: 7 },
    // Media
    images: { type: [String], default: [] },
    videoUrl: { type: String },
    // Specifications & Tags
    specifications: { type: [specificationSchema], default: [] },
    tags: { type: [String], default: [] },
    // Shipping
    weight: { type: Number, default: 0 },
    dimensions: { type: dimensionSchema, default: () => ({}) },
    unitsPerCarton: { type: Number, default: 1 },
    // B2B Specific
    brand: { type: String, default: "No Brand" },
    origin: { type: String },
    sampleAvailable: { type: Boolean, default: false },
    customizationAvailable: { type: Boolean, default: false },
    warranty: { type: String },
    availableForRFQ: { type: Boolean, default: true },
    // SEO
    metaTitle: { type: String },
    metaDescription: { type: String },
    // Status
    isActive: { type: Boolean, default: true },
    isFeatured: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
}, { timestamps: true });
// 🔥 Auto slug
productSchema.pre("validate", function (next) {
    if (this.name && !this.slug) {
        this.slug =
            this.name
                .toLowerCase()
                .trim()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/^-+|-+$/g, "") +
                "-" +
                Date.now().toString().slice(-4);
    }
    next();
});
// 🔥 Indexes
productSchema.index({ categoryId: 1, isActive: 1 });
productSchema.index({ subcategoryId: 1, isActive: 1 });
productSchema.index({ name: "text", description: "text" });
productSchema.index({ price: 1 });
exports.Product = (0, mongoose_1.model)("Product", productSchema);
