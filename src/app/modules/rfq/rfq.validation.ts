// src/modules/rfq/rfq.validation.ts
import z from "zod";
import {
  IndustryType,
  DeliveryTimeline,
  PaymentTerms,
  RFQPriority,
} from "./rfq.interface";

// Create RFQ Validation
export const createRFQZodSchema = z.object({
  body: z.object({
    fullName: z.string().min(2, "Full name is required"),
    companyName: z.string().min(2, "Company name is required"),
    workEmail: z.string().email("Valid email is required"),
    phone: z.string().min(10, "Valid phone number is required"),
    industry: z.nativeEnum(IndustryType).default(IndustryType.OTHER),
    productDetails: z.string().min(10, "Product details are required"),
    quantity: z.string().min(1, "Quantity is required"),
    targetPrice: z.string().optional(),
    paymentTerms: z.nativeEnum(PaymentTerms).default(PaymentTerms.CASH),
    deliveryTimeline: z.nativeEnum(DeliveryTimeline).default(DeliveryTimeline.STANDARD),
    priority: z.nativeEnum(RFQPriority).default(RFQPriority.STANDARD),
    items: z
      .array(
        z.object({
          productTitle: z.string(),
          quantity: z.string(),
          unit: z.string().optional(),
          specifications: z.string().optional(),
          preferredBrand: z.string().optional(),
          estimatedPrice: z.number().optional(),
        })
      )
      .optional(),
    attachments: z
      .array(
        z.object({
          fileName: z.string(),
          fileUrl: z.string(),
          fileSize: z.number(),
          fileType: z.string(),
        })
      )
      .optional(),
  }),
});



// 🔥 Update RFQ Status Validation - সহজ করুন
export const updateRFQStatusZodSchema = z.object({
  body: z.object({
    status: z.enum(["APPROVED", "REJECTED", "UNDER_REVIEW"]),
    adminNote: z.string().optional(),
    quotedPrice: z.number().optional(),
  }),
});

// Add Quotation to RFQ Validation
export const addQuotationToRFQZodSchema = z.object({
  body: z.object({
    quotationId: z.string(),
    quotedPrice: z.number(),
  }),
});