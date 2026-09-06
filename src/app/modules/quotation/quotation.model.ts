import { Schema, model } from "mongoose";
import { IQuotation, QuotationStatus, SlaPriority } from "./quotation.interface";

const quotationItemSchema = new Schema(
  {
    productTitle: { type: String, required: true },
    quantity: { type: Number, required: true },
    unit: { type: String, default: "Pcs" },
  },
  { _id: false }
);

const quotationSchema = new Schema<IQuotation>(
  {
    companyName: { type: String, required: true },
    contactPerson: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    items: [quotationItemSchema],
    priority: { type: String, enum: Object.values(SlaPriority), default: SlaPriority.STANDARD },
    status: { type: String, enum: Object.values(QuotationStatus), default: QuotationStatus.PENDING },
    offeredPrice: { type: Number },
    adminNote: { type: String },
  },
  { timestamps: true }
);

export const Quotation = model<IQuotation>("Quotation", quotationSchema);