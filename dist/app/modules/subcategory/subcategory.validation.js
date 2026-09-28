"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateSubcategoryZodSchema = exports.createSubcategoryZodSchema = void 0;
// src/modules/subcategory/subcategory.validation.ts
const zod_1 = __importDefault(require("zod"));
exports.createSubcategoryZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string().min(2, "Name is required"),
        slug: zod_1.default.string().optional(),
        categoryId: zod_1.default.string().min(1, "Parent category is required"),
        description: zod_1.default.string().optional(),
        order: zod_1.default.number().optional().default(0),
        isActive: zod_1.default.boolean().optional().default(true),
    }),
});
exports.updateSubcategoryZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string().min(2).optional(),
        slug: zod_1.default.string().optional(),
        categoryId: zod_1.default.string().optional(),
        description: zod_1.default.string().optional(),
        order: zod_1.default.number().optional(),
        isActive: zod_1.default.boolean().optional(),
    }),
});
