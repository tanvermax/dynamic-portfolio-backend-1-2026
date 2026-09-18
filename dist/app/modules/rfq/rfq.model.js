"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RFQ = void 0;
// src/modules/rfq/rfq.model.ts
const mongoose_1 = require("mongoose");
const rfq_interface_1 = require("./rfq.interface");
const rfqItemSchema = new mongoose_1.Schema({
    productTitle: { type: String, required: true },
    quantity: { type: String, required: true },
    unit: { type: String, default: "Pcs" },
    specifications: { type: String },
    preferredBrand: { type: String },
    estimatedPrice: { type: Number },
}, { _id: false });
const attachmentSchema = new mongoose_1.Schema({
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileSize: { type: Number, required: true },
    fileType: { type: String, required: true },
}, { _id: false });
const rfqSchema = new mongoose_1.Schema({
    rfqNumber: {
        type: String,
        required: true,
        unique: true,
        // 🔥 Default value যোগ করুন
        default: function () {
            const year = new Date().getFullYear();
            const random = Math.floor(100000 + Math.random() * 900000);
            return `RFQ-${year}-${random}`;
        }
    },
    fullName: { type: String, required: true },
    companyName: { type: String, required: true },
    workEmail: { type: String, required: true },
    phone: { type: String, required: true },
    industry: {
        type: String,
        enum: Object.values(rfq_interface_1.IndustryType),
        default: rfq_interface_1.IndustryType.OTHER,
    },
    productDetails: { type: String, required: true },
    quantity: { type: String, required: true },
    targetPrice: { type: String },
    paymentTerms: {
        type: String,
        enum: Object.values(rfq_interface_1.PaymentTerms),
        default: rfq_interface_1.PaymentTerms.CASH,
    },
    deliveryTimeline: {
        type: String,
        enum: Object.values(rfq_interface_1.DeliveryTimeline),
        default: rfq_interface_1.DeliveryTimeline.STANDARD,
    },
    items: [rfqItemSchema],
    priority: {
        type: String,
        enum: Object.values(rfq_interface_1.RFQPriority),
        default: rfq_interface_1.RFQPriority.STANDARD,
    },
    status: {
        type: String,
        enum: Object.values(rfq_interface_1.RFQStatus),
        default: rfq_interface_1.RFQStatus.PENDING,
    },
    adminNote: { type: String },
    quotedPrice: { type: Number },
    quotationId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Quotation" },
    orderId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Order" },
    attachments: [attachmentSchema],
}, { timestamps: true });
// 🔥 pre-save hook - rfqNumber জেনারেট করুন
rfqSchema.pre("save", function (next) {
    if (!this.rfqNumber) {
        const year = new Date().getFullYear();
        const random = Math.floor(100000 + Math.random() * 900000);
        this.rfqNumber = `RFQ-${year}-${random}`;
    }
    next();
});
// 🔥 pre-validate hook - নিশ্চিত করুন rfqNumber আছে
rfqSchema.pre("validate", function (next) {
    if (!this.rfqNumber) {
        const year = new Date().getFullYear();
        const random = Math.floor(100000 + Math.random() * 900000);
        this.rfqNumber = `RFQ-${year}-${random}`;
    }
    next();
});
exports.RFQ = (0, mongoose_1.model)("RFQ", rfqSchema);
