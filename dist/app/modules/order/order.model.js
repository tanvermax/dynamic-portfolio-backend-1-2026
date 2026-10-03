"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Order = void 0;
const mongoose_1 = require("mongoose");
const order_interface_1 = require("./order.interface");
// ============================================
// Sub-schemas
// ============================================
const orderItemSchema = new mongoose_1.Schema({
    productId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Product", required: true },
    productName: { type: String, required: true },
    productSku: { type: String },
    productImage: { type: String },
    quantity: { type: Number, required: true, min: 1 },
    unit: { type: String, default: "pcs" },
    unitPrice: { type: Number, required: true, min: 0 },
    discount: { type: Number, default: 0, min: 0 },
    taxRate: { type: Number, default: 0, min: 0, max: 100 },
    total: { type: Number, required: true, min: 0 },
}, { _id: true });
const paymentRecordSchema = new mongoose_1.Schema({
    amount: { type: Number, required: true, min: 0 },
    method: {
        type: String,
        enum: Object.values(order_interface_1.PaymentMethod),
        required: true,
    },
    transactionId: { type: String },
    reference: { type: String },
    note: { type: String },
    paidAt: { type: Date, default: Date.now },
    receivedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
}, { _id: true });
const statusHistorySchema = new mongoose_1.Schema({
    status: {
        type: String,
        enum: Object.values(order_interface_1.OrderStatus),
        required: true,
    },
    changedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    changedByName: { type: String },
    note: { type: String },
    timestamp: { type: Date, default: Date.now },
}, { _id: false });
const attachmentSchema = new mongoose_1.Schema({
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileSize: { type: Number },
    fileType: { type: String },
    uploadedAt: { type: Date, default: Date.now },
}, { _id: true });
const shippingAddressSchema = new mongoose_1.Schema({
    label: { type: String },
    address: { type: String, required: true },
    city: { type: String, required: true },
    zone: { type: String },
    phone: { type: String },
    contactPerson: { type: String },
}, { _id: false });
const companyInfoSchema = new mongoose_1.Schema({
    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    binOrTaxId: { type: String },
}, { _id: false });
// ============================================
// Main Order Schema
// ============================================
const orderSchema = new mongoose_1.Schema({
    // Order identity
    orderNumber: {
        type: String,
        required: true,
        unique: true,
        index: true,
        uppercase: true,
    },
    // References
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", index: true },
    rfqId: { type: mongoose_1.Schema.Types.ObjectId, ref: "RFQ" },
    quotationId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Quotation" },
    // Snapshots
    companyInfo: { type: companyInfoSchema, required: true },
    shippingAddress: { type: shippingAddressSchema, required: true },
    // Items
    items: {
        type: [orderItemSchema],
        required: true,
        validate: {
            validator: (v) => v && v.length > 0,
            message: "Order must have at least one item",
        },
    },
    // Pricing
    subtotal: { type: Number, required: true, min: 0 },
    taxAmount: { type: Number, default: 0, min: 0 },
    shippingCost: { type: Number, default: 0, min: 0 },
    discountAmount: { type: Number, default: 0, min: 0 },
    grandTotal: { type: Number, required: true, min: 0 },
    // Payment
    paymentMethod: {
        type: String,
        enum: Object.values(order_interface_1.PaymentMethod),
        default: order_interface_1.PaymentMethod.CASH,
    },
    paymentStatus: {
        type: String,
        enum: Object.values(order_interface_1.PaymentStatus),
        default: order_interface_1.PaymentStatus.UNPAID,
        index: true,
    },
    paidAmount: { type: Number, default: 0, min: 0 },
    dueAmount: { type: Number, default: 0, min: 0 },
    paymentDueDate: { type: Date },
    payments: { type: [paymentRecordSchema], default: [] },
    // Status
    orderStatus: {
        type: String,
        enum: Object.values(order_interface_1.OrderStatus),
        default: order_interface_1.OrderStatus.PENDING,
        index: true,
    },
    priority: {
        type: String,
        enum: Object.values(order_interface_1.OrderPriority),
        default: order_interface_1.OrderPriority.STANDARD,
    },
    statusHistory: { type: [statusHistorySchema], default: [] },
    // Delivery
    expectedDeliveryDate: { type: Date },
    actualDeliveryDate: { type: Date },
    deliveryNote: { type: String },
    // Shipment links
    shipmentTrackingIds: { type: [String], default: [] },
    // Notes
    customerNote: { type: String },
    adminNote: { type: String },
    // Attachments
    attachments: { type: [attachmentSchema], default: [] },
    // Audit
    createdBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    updatedBy: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    isDeleted: { type: Boolean, default: false, index: true },
}, {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
});
// ============================================
// Indexes
// ============================================
orderSchema.index({ createdAt: -1 });
orderSchema.index({ "companyInfo.email": 1 });
orderSchema.index({ orderStatus: 1, paymentStatus: 1 });
// ============================================
// Auto-generate Order Number: ORD-YYYY-NNNNNN
// ============================================
orderSchema.pre("validate", function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        if (this.orderNumber)
            return next();
        const year = new Date().getFullYear();
        const prefix = `ORD-${year}-`;
        // Find last order of this year
        const lastOrder = yield (0, mongoose_1.model)("Order")
            .findOne({ orderNumber: { $regex: `^${prefix}` } })
            .sort({ orderNumber: -1 })
            .select("orderNumber")
            .lean();
        let nextSeq = 1;
        if (lastOrder === null || lastOrder === void 0 ? void 0 : lastOrder.orderNumber) {
            const lastSeq = parseInt(lastOrder.orderNumber.split("-")[2], 10);
            if (!isNaN(lastSeq))
                nextSeq = lastSeq + 1;
        }
        this.orderNumber = `${prefix}${String(nextSeq).padStart(6, "0")}`;
        next();
    });
});
// ============================================
// Auto-calculate totals (defensive)
// ============================================
orderSchema.pre("save", function (next) {
    // If items changed → recalc
    if (this.isModified("items") || this.isNew) {
        let subtotal = 0;
        let taxAmount = 0;
        for (const item of this.items) {
            const lineTotal = (item.unitPrice - (item.discount || 0)) * item.quantity;
            subtotal += lineTotal;
            if (item.taxRate) {
                taxAmount += (lineTotal * item.taxRate) / 100;
            }
        }
        this.subtotal = subtotal;
        this.taxAmount = taxAmount;
        this.grandTotal =
            subtotal + taxAmount + (this.shippingCost || 0) - (this.discountAmount || 0);
        this.dueAmount = Math.max(0, this.grandTotal - (this.paidAmount || 0));
        // Auto-update paymentStatus
        if (this.paidAmount <= 0) {
            this.paymentStatus = order_interface_1.PaymentStatus.UNPAID;
        }
        else if (this.paidAmount < this.grandTotal) {
            this.paymentStatus = order_interface_1.PaymentStatus.PARTIAL;
        }
        else {
            this.paymentStatus = order_interface_1.PaymentStatus.PAID;
        }
    }
    next();
});
exports.Order = (0, mongoose_1.model)("Order", orderSchema);
