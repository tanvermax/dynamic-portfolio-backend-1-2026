"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.addQuotationToRFQZodSchema = exports.updateRFQStatusZodSchema = exports.createRFQZodSchema = void 0;
// src/modules/rfq/rfq.validation.ts
const zod_1 = __importDefault(require("zod"));
const rfq_interface_1 = require("./rfq.interface");
// Create RFQ Validation
exports.createRFQZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        fullName: zod_1.default.string().min(2, "Full name is required"),
        companyName: zod_1.default.string().min(2, "Company name is required"),
        workEmail: zod_1.default.string().email("Valid email is required"),
        phone: zod_1.default.string().min(10, "Valid phone number is required"),
        industry: zod_1.default.nativeEnum(rfq_interface_1.IndustryType).default(rfq_interface_1.IndustryType.OTHER),
        productDetails: zod_1.default.string().min(10, "Product details are required"),
        quantity: zod_1.default.string().min(1, "Quantity is required"),
        targetPrice: zod_1.default.string().optional(),
        paymentTerms: zod_1.default.nativeEnum(rfq_interface_1.PaymentTerms).default(rfq_interface_1.PaymentTerms.CASH),
        deliveryTimeline: zod_1.default.nativeEnum(rfq_interface_1.DeliveryTimeline).default(rfq_interface_1.DeliveryTimeline.STANDARD),
        priority: zod_1.default.nativeEnum(rfq_interface_1.RFQPriority).default(rfq_interface_1.RFQPriority.STANDARD),
        items: zod_1.default
            .array(zod_1.default.object({
            productTitle: zod_1.default.string(),
            quantity: zod_1.default.string(),
            unit: zod_1.default.string().optional(),
            specifications: zod_1.default.string().optional(),
            preferredBrand: zod_1.default.string().optional(),
            estimatedPrice: zod_1.default.number().optional(),
        }))
            .optional(),
        attachments: zod_1.default
            .array(zod_1.default.object({
            fileName: zod_1.default.string(),
            fileUrl: zod_1.default.string(),
            fileSize: zod_1.default.number(),
            fileType: zod_1.default.string(),
        }))
            .optional(),
    }),
});
// 🔥 Update RFQ Status Validation - সহজ করুন
exports.updateRFQStatusZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        status: zod_1.default.enum(["APPROVED", "REJECTED", "UNDER_REVIEW"]),
        adminNote: zod_1.default.string().optional(),
        quotedPrice: zod_1.default.number().optional(),
    }),
});
// Add Quotation to RFQ Validation
exports.addQuotationToRFQZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        quotationId: zod_1.default.string(),
        quotedPrice: zod_1.default.number(),
    }),
});
