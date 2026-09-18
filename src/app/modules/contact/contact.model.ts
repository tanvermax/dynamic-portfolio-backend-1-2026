// src/modules/contact/contact.model.ts
import { Schema, model } from "mongoose";
import {
  IContact,
  ContactPriority,
  ContactStatus,
  ContactSubject,
} from "./contact.interface";

const replySchema = new Schema(
  {
    message: { type: String, required: true },
    repliedBy: { type: Schema.Types.ObjectId, ref: "User" },
    repliedByName: { type: String },
    repliedAt: { type: Date, default: Date.now },
  },
  { _id: true }
);

const contactSchema = new Schema<IContact>(
  {
    ticketNumber: {
      type: String,
      required: true,
      unique: true,
      default: () => {
        const year = new Date().getFullYear();
        const random = Math.floor(100000 + Math.random() * 900000);
        return `TKT-${year}-${random}`;
      },
    },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    company: { type: String, required: true },
    subject: {
      type: String,
      enum: Object.values(ContactSubject),
      default: ContactSubject.GENERAL,
    },
    message: { type: String, required: true },
    priority: {
      type: String,
      enum: Object.values(ContactPriority),
      default: ContactPriority.STANDARD,
    },
    status: {
      type: String,
      enum: Object.values(ContactStatus),
      default: ContactStatus.NEW,
    },
    adminNote: { type: String },
    replies: [replySchema],
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    resolvedAt: { type: Date },
  },
  { timestamps: true }
);

contactSchema.pre("save", function (next) {
  if (!this.ticketNumber) {
    const year = new Date().getFullYear();
    const random = Math.floor(100000 + Math.random() * 900000);
    this.ticketNumber = `TKT-${year}-${random}`;
  }
  next();
});

export const Contact = model<IContact>("Contact", contactSchema);