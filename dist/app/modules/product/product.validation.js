"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateProductZodSchema = exports.createProductZodSchema = void 0;
const zod_1 = __importDefault(require("zod"));
exports.createProductZodSchema = zod_1.default.object({
    title: zod_1.default.string({ message: "Product title is required" }).min(3),
    sku: zod_1.default.string({ message: "SKU is required" }),
    description: zod_1.default.string({ message: "Description is required" }),
    category: zod_1.default.string({ message: "Category is required" }),
    subCategory: zod_1.default.string().optional(),
    brand: zod_1.default.string().optional(),
    unit: zod_1.default.string().optional().default("Pcs"),
    price: zod_1.default.number().positive({ message: "Price must be greater than 0" }),
    stock: zod_1.default.number().min(0, { message: "Stock cannot be negative" }),
    minOrderQuantity: zod_1.default.number().min(1).optional().default(1),
    images: zod_1.default.array(zod_1.default.string().url({ message: "Image must be a valid URL" })).min(1),
    specifications: zod_1.default.record(zod_1.default.string(), zod_1.default.any()).optional(),
    isFeatured: zod_1.default.boolean().optional(),
    isAvailable: zod_1.default.boolean().optional(),
});
exports.updateProductZodSchema = exports.createProductZodSchema.partial();
