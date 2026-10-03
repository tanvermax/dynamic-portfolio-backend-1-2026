"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderQueryZodSchema = exports.cancelOrderZodSchema = exports.updateOrderZodSchema = exports.recordPaymentZodSchema = exports.updateOrderStatusZodSchema = exports.createOrderZodSchema = void 0;
const zod_1 = __importDefault(require("zod"));
const order_interface_1 = require("./order.interface");
// ============================================
// Create Order (Buyer)
// ============================================
exports.createOrderZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        userId: zod_1.default.string().optional(),
        rfqId: zod_1.default.string().optional(),
        quotationId: zod_1.default.string().optional(),
        companyInfo: zod_1.default.object({
            companyName: zod_1.default.string().min(2, "Company name is required"),
            contactPerson: zod_1.default.string().min(2, "Contact person is required"),
            email: zod_1.default.string().email("Valid email required"),
            phone: zod_1.default.string().min(10, "Valid phone required"),
            binOrTaxId: zod_1.default.string().optional(),
        }),
        shippingAddress: zod_1.default.object({
            label: zod_1.default.string().optional(),
            address: zod_1.default.string().min(5, "Address is required"),
            city: zod_1.default.string().min(2, "City is required"),
            zone: zod_1.default.string().optional(),
            phone: zod_1.default.string().optional(),
            contactPerson: zod_1.default.string().optional(),
        }),
        items: zod_1.default
            .array(zod_1.default.object({
            productId: zod_1.default.string().min(1, "Product ID required"),
            productName: zod_1.default.string().min(1),
            productSku: zod_1.default.string().optional(),
            productImage: zod_1.default.string().optional(),
            quantity: zod_1.default.number().min(1, "Quantity must be at least 1"),
            unit: zod_1.default.string().default("pcs"),
            unitPrice: zod_1.default.number().min(0, "Unit price required"),
            discount: zod_1.default.number().min(0).default(0),
            taxRate: zod_1.default.number().min(0).max(100).default(0),
            total: zod_1.default.number().min(0),
        }))
            .min(1, "At least one item required"),
        shippingCost: zod_1.default.number().min(0).default(0),
        discountAmount: zod_1.default.number().min(0).default(0),
        paymentMethod: zod_1.default.nativeEnum(order_interface_1.PaymentMethod).default(order_interface_1.PaymentMethod.CASH),
        priority: zod_1.default.nativeEnum(order_interface_1.OrderPriority).default(order_interface_1.OrderPriority.STANDARD),
        customerNote: zod_1.default.string().optional(),
    }),
});
// ============================================
// Update Status (Admin)
// ============================================
exports.updateOrderStatusZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        status: zod_1.default.nativeEnum(order_interface_1.OrderStatus),
        note: zod_1.default.string().optional(),
        deliveryNote: zod_1.default.string().optional(),
        actualDeliveryDate: zod_1.default.string().optional(),
    }),
});
// ============================================
// Record Payment (Admin)
// ============================================
exports.recordPaymentZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        amount: zod_1.default.number().min(0.01, "Amount must be positive"),
        method: zod_1.default.nativeEnum(order_interface_1.PaymentMethod),
        transactionId: zod_1.default.string().optional(),
        reference: zod_1.default.string().optional(),
        note: zod_1.default.string().optional(),
    }),
});
// ============================================
// Update Order (Admin — limited fields)
// ============================================
exports.updateOrderZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        adminNote: zod_1.default.string().optional(),
        priority: zod_1.default.nativeEnum(order_interface_1.OrderPriority).optional(),
        expectedDeliveryDate: zod_1.default.string().optional(),
        shippingCost: zod_1.default.number().min(0).optional(),
        discountAmount: zod_1.default.number().min(0).optional(),
        paymentMethod: zod_1.default.nativeEnum(order_interface_1.PaymentMethod).optional(),
    }),
});
// ============================================
// Cancel Order
// ============================================
exports.cancelOrderZodSchema = zod_1.default.object({
    body: zod_1.default.object({
        reason: zod_1.default.string().min(3, "Cancel reason required"),
    }),
});
// ============================================
// Query filters
// ============================================
exports.orderQueryZodSchema = zod_1.default.object({
    query: zod_1.default.object({
        status: zod_1.default.nativeEnum(order_interface_1.OrderStatus).optional(),
        paymentStatus: zod_1.default.nativeEnum(order_interface_1.PaymentStatus).optional(),
        priority: zod_1.default.nativeEnum(order_interface_1.OrderPriority).optional(),
        search: zod_1.default.string().optional(),
        startDate: zod_1.default.string().optional(),
        endDate: zod_1.default.string().optional(),
        page: zod_1.default.string().optional(),
        limit: zod_1.default.string().optional(),
    }),
});
