import z from "zod";
import {
  OrderStatus,
  PaymentMethod,
  PaymentStatus,
  OrderPriority,
} from "./order.interface";

// ============================================
// Create Order (Buyer)
// ============================================
export const createOrderZodSchema = z.object({
  body: z.object({
    userId: z.string().optional(),
    rfqId: z.string().optional(),
    quotationId: z.string().optional(),

    companyInfo: z.object({
      companyName: z.string().min(2, "Company name is required"),
      contactPerson: z.string().min(2, "Contact person is required"),
      email: z.string().email("Valid email required"),
      phone: z.string().min(10, "Valid phone required"),
      binOrTaxId: z.string().optional(),
    }),

    shippingAddress: z.object({
      label: z.string().optional(),
      address: z.string().min(5, "Address is required"),
      city: z.string().min(2, "City is required"),
      zone: z.string().optional(),
      phone: z.string().optional(),
      contactPerson: z.string().optional(),
    }),

    items: z
      .array(
        z.object({
          productId: z.string().min(1, "Product ID required"),
          productName: z.string().min(1),
          productSku: z.string().optional(),
          productImage: z.string().optional(),
          quantity: z.number().min(1, "Quantity must be at least 1"),
          unit: z.string().default("pcs"),
          unitPrice: z.number().min(0, "Unit price required"),
          discount: z.number().min(0).default(0),
          taxRate: z.number().min(0).max(100).default(0),
          total: z.number().min(0),
        })
      )
      .min(1, "At least one item required"),

    shippingCost: z.number().min(0).default(0),
    discountAmount: z.number().min(0).default(0),

    paymentMethod: z.nativeEnum(PaymentMethod).default(PaymentMethod.CASH),
    priority: z.nativeEnum(OrderPriority).default(OrderPriority.STANDARD),

    customerNote: z.string().optional(),
  }),
});

// ============================================
// Update Status (Admin)
// ============================================
export const updateOrderStatusZodSchema = z.object({
  body: z.object({
    status: z.nativeEnum(OrderStatus),
    note: z.string().optional(),
    deliveryNote: z.string().optional(),
    actualDeliveryDate: z.string().optional(),
  }),
});

// ============================================
// Record Payment (Admin)
// ============================================
export const recordPaymentZodSchema = z.object({
  body: z.object({
    amount: z.number().min(0.01, "Amount must be positive"),
    method: z.nativeEnum(PaymentMethod),
    transactionId: z.string().optional(),
    reference: z.string().optional(),
    note: z.string().optional(),
  }),
});

// ============================================
// Update Order (Admin — limited fields)
// ============================================
export const updateOrderZodSchema = z.object({
  body: z.object({
    adminNote: z.string().optional(),
    priority: z.nativeEnum(OrderPriority).optional(),
    expectedDeliveryDate: z.string().optional(),
    shippingCost: z.number().min(0).optional(),
    discountAmount: z.number().min(0).optional(),
    paymentMethod: z.nativeEnum(PaymentMethod).optional(),
  }),
});

// ============================================
// Cancel Order
// ============================================
export const cancelOrderZodSchema = z.object({
  body: z.object({
    reason: z.string().min(3, "Cancel reason required"),
  }),
});

// ============================================
// Query filters
// ============================================
export const orderQueryZodSchema = z.object({
  query: z.object({
    status: z.nativeEnum(OrderStatus).optional(),
    paymentStatus: z.nativeEnum(PaymentStatus).optional(),
    priority: z.nativeEnum(OrderPriority).optional(),
    search: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    page: z.string().optional(),
    limit: z.string().optional(),
  }),
});