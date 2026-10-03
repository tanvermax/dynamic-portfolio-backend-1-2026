"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductZodSchema = exports.createProductZodSchema = void 0;
// src/modules/product/product.validation.ts
const zod_1 = __importDefault(require("zod"));
exports.createProductZodSchema = zod_1.default.object({
    name: zod_1.default.string().min(2, "Product name is required"),
    slug: zod_1.default.string().optional(),
    sku: zod_1.default.string().min(1, "SKU is required"),
    shortDescription: zod_1.default.string().optional(),
    description: zod_1.default.string().optional(),
    categoryId: zod_1.default.string().min(1, "Category is required"),
    subcategoryId: zod_1.default.string().min(1, "Subcategory is required"),
    price: zod_1.default.number().min(0, "Price must be positive"),
    discountPrice: zod_1.default.number().min(0).optional(),
    unit: zod_1.default.string().default("piece"),
    moq: zod_1.default.number().min(1).default(1),
    taxRate: zod_1.default.number().min(0).max(100).optional(),
    isNegotiable: zod_1.default.boolean().default(false),
    stock: zod_1.default.number().min(0).default(50),
    isInStock: zod_1.default.boolean().default(true),
    leadTime: zod_1.default.number().optional(),
    images: zod_1.default.array(zod_1.default.string()).default([]),
    videoUrl: zod_1.default.string().optional(),
    specifications: zod_1.default
        .array(zod_1.default.object({ key: zod_1.default.string(), value: zod_1.default.string() }))
        .optional(),
    tags: zod_1.default.array(zod_1.default.string()).optional(),
    weight: zod_1.default.number().optional(),
    dimensions: zod_1.default
        .object({
        length: zod_1.default.number().default(0),
        width: zod_1.default.number().default(0),
        height: zod_1.default.number().default(0),
    })
        .optional(),
    unitsPerCarton: zod_1.default.number().optional(),
    brand: zod_1.default.string().optional(),
    origin: zod_1.default.string().optional(),
    sampleAvailable: zod_1.default.boolean().default(false),
    customizationAvailable: zod_1.default.boolean().default(false),
    warranty: zod_1.default.string().optional(),
    availableForRFQ: zod_1.default.boolean().default(true),
    metaTitle: zod_1.default.string().optional(),
    metaDescription: zod_1.default.string().optional(),
    isActive: zod_1.default.boolean().default(true),
    isFeatured: zod_1.default.boolean().default(false),
});
// src/modules/product/product.validation.ts
exports.updateProductZodSchema = exports.createProductZodSchema
    .partial()
    .extend({
    existingImages: zod_1.default.string().optional(), // 🔥 ADD THIS
});
