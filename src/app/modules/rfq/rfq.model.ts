// src/modules/rfq/rfq.model.ts
import { Schema, model } from "mongoose";
import {
  IRFQ,
  RFQPriority,
  RFQStatus,
  IndustryType,
  DeliveryTimeline,
  PaymentTerms,
} from "./rfq.interface";

const rfqItemSchema = new Schema(
  {
    productTitle: { type: String, required: true },
    quantity: { type: String, required: true },
    unit: { type: String, default: "Pcs" },
    specifications: { type: String },
    preferredBrand: { type: String },
    estimatedPrice: { type: Number },
  },
  { _id: false }
);

const attachmentSchema = new Schema(
  {
    fileName: { type: String, required: true },
    fileUrl: { type: String, required: true },
    fileSize: { type: Number, required: true },
    fileType: { type: String, required: true },
  },
  { _id: false }
);

const rfqSchema = new Schema<IRFQ>(
  {
    rfqNumber: { 
      type: String, 
      required: true, 
      unique: true,
      // 🔥 Default value যোগ করুন
      default: function() {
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
      enum: Object.values(IndustryType),
      default: IndustryType.OTHER,
    },
    productDetails: { type: String, required: true },
    quantity: { type: String, required: true },
    targetPrice: { type: String },
    paymentTerms: {
      type: String,
      enum: Object.values(PaymentTerms),
      default: PaymentTerms.CASH,
    },
    deliveryTimeline: {
      type: String,
      enum: Object.values(DeliveryTimeline),
      default: DeliveryTimeline.STANDARD,
    },
    items: [rfqItemSchema],
    priority: {
      type: String,
      enum: Object.values(RFQPriority),
      default: RFQPriority.STANDARD,
    },
    status: {
      type: String,
      enum: Object.values(RFQStatus),
      default: RFQStatus.PENDING,
    },
    adminNote: { type: String },
    quotedPrice: { type: Number },
    quotationId: { type: Schema.Types.ObjectId, ref: "Quotation" },
    orderId: { type: Schema.Types.ObjectId, ref: "Order" },
    attachments: [attachmentSchema],
  },
  { timestamps: true }
);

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

export const RFQ = model<IRFQ>("RFQ", rfqSchema);