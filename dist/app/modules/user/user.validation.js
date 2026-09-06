"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateMeZodSchema = exports.createUserZodSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const user_interface_1 = require("./user.interface");
exports.createUserZodSchema = zod_1.default.object({
    name: zod_1.default
        .string({ message: "Name is required" })
        .min(2, { message: "Name must be at least 2 characters" })
        .max(50, { message: "Name cannot exceed 50 characters" }),
    email: zod_1.default
        .string({ message: "Email is required" })
        .email({ message: "Invalid email address format" }),
    password: zod_1.default.string({ message: "Password is required" }),
    role: zod_1.default
        .nativeEnum(user_interface_1.Role, { message: "Invalid role specified" })
        .optional()
        .default(user_interface_1.Role.USER),
    phone: zod_1.default.number().optional(),
    address: zod_1.default.string().optional(),
    companyName: zod_1.default.string().optional(),
    binOrTaxId: zod_1.default.string().optional(),
});
exports.updateMeZodSchema = zod_1.default.object({
    name: zod_1.default.string().min(2).max(50).optional(),
    phone: zod_1.default.number().optional(),
    address: zod_1.default.string().optional(),
    companyName: zod_1.default.string().optional(),
    binOrTaxId: zod_1.default.string().optional(),
    picture: zod_1.default.string().optional(),
});
