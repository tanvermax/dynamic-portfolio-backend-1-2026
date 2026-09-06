import { Types } from "mongoose";

export enum SlaPriority {
  STANDARD = "STANDARD", // 48-72 Hours Response
  HIGH = "HIGH",         // 24 Hours Response
  URGENT = "URGENT",     // 4 Hours Response (SLA Priority)
}

export enum QuotationStatus {
  PENDING = "PENDING",
  UNDER_REVIEW = "UNDER_REVIEW",
  QUOTED = "QUOTED",
  REJECTED = "REJECTED",
}

export interface IQuotationItem {
  productTitle: string;
  quantity: number;
  unit: string;
}

export interface IQuotation {
  _id?: Types.ObjectId;
  companyName: string;
  contactPerson: string;
  email: string;
  phone: string;
  items: IQuotationItem[];
  priority: SlaPriority;
  status: QuotationStatus;
  offeredPrice?: number;
  adminNote?: string;
  createdAt?: Date;
  updatedAt?: Date;
}