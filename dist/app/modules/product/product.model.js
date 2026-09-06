"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Product = void 0;
const mongoose_1 = require("mongoose");
const bulkDiscountSchema = new mongoose_1.Schema({
    minQuantity: { type: Number, required: true },
    discountPercentage: { type: Number, required: true },
}, { _id: false });
const productSchema = new mongoose_1.Schema({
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
}, {
    timestamps: true,
});
// Fast Search Text Index
productSchema.index({ title: "text", category: "text", brand: "text", sku: "text" });
exports.Product = (0, mongoose_1.model)("Product", productSchema);
