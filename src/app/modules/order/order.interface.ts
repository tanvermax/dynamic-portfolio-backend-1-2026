import { Types } from "mongoose";

// ============================================
// 🎯 ORDER STATUS WORKFLOW
// ============================================
export enum OrderStatus {
  PENDING = "PENDING",                 // Order তৈরি, admin এখনো confirm করেনি
  CONFIRMED = "CONFIRMED",             // Admin confirm করেছে
  PROCESSING = "PROCESSING",           // Factory/procurement চলছে
  READY_TO_SHIP = "READY_TO_SHIP",     // Package ready, pickup pending
  SHIPPED = "SHIPPED",                 // Shipment create হয়েছে
  IN_TRANSIT = "IN_TRANSIT",           // পথে
  OUT_FOR_DELIVERY = "OUT_FOR_DELIVERY",
  DELIVERED = "DELIVERED",             // পৌঁছেছে
  COMPLETED = "COMPLETED",             // Payment full + delivered
  CANCELLED = "CANCELLED",
  RETURNED = "RETURNED",
  REFUNDED = "REFUNDED",
}

// ============================================
// 💳 PAYMENT
// ============================================
export enum PaymentMethod {
  CASH = "CASH",               // Advance / Bank transfer
  LC = "LC",                   // Letter of Credit
  CREDIT = "CREDIT",           // 30-day corporate credit
  ONLINE = "ONLINE",           // Online payment
}

export enum PaymentStatus {
  UNPAID = "UNPAID",
  PARTIAL = "PARTIAL",
  PAID = "PAID",
  REFUNDED = "REFUNDED",
}

export enum OrderPriority {
  STANDARD = "STANDARD",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

// ============================================
// 📦 ORDER ITEM
// ============================================
export interface IOrderItem {
  productId: Types.ObjectId;
  productName: string;
  productSku?: string;
  productImage?: string;
  quantity: number;
  unit: string;             // pcs, kg, box
  unitPrice: number;
  discount?: number;        // per-unit discount
  taxRate?: number;         // %
  total: number;            // (unitPrice - discount) * qty
}

// ============================================
// 💰 PAYMENT RECORD (installments)
// ============================================
export interface IPaymentRecord {
  amount: number;
  method: PaymentMethod;
  transactionId?: string;
  reference?: string;       // bank ref, cheque no
  note?: string;
  paidAt: Date;
  receivedBy?: Types.ObjectId;
}

// ============================================
// 📝 STATUS HISTORY (audit trail)
// ============================================
export interface IStatusHistory {
  status: OrderStatus;
  changedBy?: Types.ObjectId;
  changedByName?: string;
  note?: string;
  timestamp: Date;
}

// ============================================
// 📎 ATTACHMENTS (PO, LC, Invoice)
// ============================================
export interface IOrderAttachment {
  fileName: string;
  fileUrl: string;
  fileSize?: number;
  fileType?: string;
  uploadedAt: Date;
}

// ============================================
// 📍 SHIPPING ADDRESS SNAPSHOT
// ============================================
export interface IOrderShippingAddress {
  label?: string;
  address: string;
  city: string;
  zone?: string;
  phone?: string;
  contactPerson?: string;
}

// ============================================
// 🏢 COMPANY SNAPSHOT
// ============================================
export interface IOrderCompanyInfo {
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  binOrTaxId?: string;
}

// ============================================
// 🎯 MAIN ORDER
// ============================================
export interface IOrder {
  _id?: Types.ObjectId;

  // Order identity
  orderNumber: string;          // ORD-2025-000123

  // References
  userId?: Types.ObjectId;      // Registered buyer
  rfqId?: Types.ObjectId;
  quotationId?: Types.ObjectId;

  // Snapshots (order creation-এ যা ছিল, সেটাই save)
  companyInfo: IOrderCompanyInfo;
  shippingAddress: IOrderShippingAddress;

  // Items
  items: IOrderItem[];

  // Pricing
  subtotal: number;
  taxAmount: number;
  shippingCost: number;
  discountAmount: number;
  grandTotal: number;

  // Payment
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  paidAmount: number;
  dueAmount: number;
  paymentDueDate?: Date;        // credit-এর জন্য
  payments: IPaymentRecord[];

  // Status
  orderStatus: OrderStatus;
  priority: OrderPriority;
  statusHistory: IStatusHistory[];

  // Delivery
  expectedDeliveryDate?: Date;
  actualDeliveryDate?: Date;
  deliveryNote?: string;

  // Link with ShipmentTracking
  shipmentTrackingIds?: string[];   // array of trackingId

  // Notes
  customerNote?: string;
  adminNote?: string;

  // Attachments
  attachments: IOrderAttachment[];

  // Audit
  createdBy?: Types.ObjectId;
  updatedBy?: Types.ObjectId;
  isDeleted: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}