// src/modules/rfq/rfq.interface.ts
import { Types } from "mongoose";

export enum RFQPriority {
  STANDARD = "STANDARD",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

export enum RFQStatus {
  PENDING = "PENDING",
  UNDER_REVIEW = "UNDER_REVIEW",
  APPROVED = "APPROVED",
  REJECTED = "REJECTED",
  QUOTED = "QUOTED",
  CONVERTED_TO_ORDER = "CONVERTED_TO_ORDER",
}

export enum IndustryType {
  RMG = "rmg",
  CONSTRUCTION = "construction",
  POWER = "power",
  PHARMA = "pharma",
  OTHER = "other",
}

export enum DeliveryTimeline {
  URGENT = "urgent",
  STANDARD = "standard",
  SCHEDULED = "scheduled",
}

export enum PaymentTerms {
  CASH = "cash",
  LC = "lc",
  CREDIT = "credit",
}

export interface IRFQItem {
  productTitle: string;
  quantity: string;
  unit: string;
  specifications?: string;
  preferredBrand?: string;
  estimatedPrice?: number;
}

export interface IRFQ {
  _id?: Types.ObjectId;
  rfqNumber: string;
  fullName: string;
  companyName: string;
  workEmail: string;
  phone: string;
  industry: IndustryType;
  productDetails: string;
  quantity: string;
  targetPrice?: string;
  paymentTerms: PaymentTerms;
  deliveryTimeline: DeliveryTimeline;
  items?: IRFQItem[];
  priority: RFQPriority;
  status: RFQStatus;
  adminNote?: string;
  quotedPrice?: number;
  quotationId?: Types.ObjectId;
  orderId?: Types.ObjectId;
  attachments?: {
    fileName: string;
    fileUrl: string;
    fileSize: number;
    fileType: string;
  }[];
  createdAt?: Date;
  updatedAt?: Date;
}