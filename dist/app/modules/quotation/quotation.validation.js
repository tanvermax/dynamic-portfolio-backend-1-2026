"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createQuotationZodSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const quotation_interface_1 = require("./quotation.interface");
exports.createQuotationZodSchema = zod_1.default.object({
    companyName: zod_1.default.string({ message: "Company name is required" }),
    contactPerson: zod_1.default.string({ message: "Contact person name is required" }),
    email: zod_1.default.string().email({ message: "Valid email is required" }),
    phone: zod_1.default.string({ message: "Phone number is required" }),
    items: zod_1.default.array(zod_1.default.object({
        productTitle: zod_1.default.string(),
        quantity: zod_1.default.number().positive(),
        unit: zod_1.default.string().optional(),
    })).min(1, { message: "At least one item is required for quotation" }),
    priority: zod_1.default.nativeEnum(quotation_interface_1.SlaPriority).optional(),
});
