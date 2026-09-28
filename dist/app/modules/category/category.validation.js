"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateCategoryZodSchema = exports.createCategoryZodSchema = void 0;
// src/modules/category/category.validation.ts
const zod_1 = __importDefault(require("zod"));
exports.createCategoryZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string().min(2, "Name is required"),
        slug: zod_1.default.string().optional(),
        description: zod_1.default.string().optional(),
        image: zod_1.default.string().optional(),
        icon: zod_1.default.string().optional(),
        order: zod_1.default.number().optional().default(0),
        isActive: zod_1.default.boolean().optional().default(true),
    }),
});
exports.updateCategoryZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        name: zod_1.default.string().min(2).optional(),
        slug: zod_1.default.string().optional(),
        description: zod_1.default.string().optional(),
        image: zod_1.default.string().optional(),
        icon: zod_1.default.string().optional(),
        order: zod_1.default.number().optional(),
        isActive: zod_1.default.boolean().optional(),
    }),
});
