// src/modules/contact/contact.interface.ts
import { Types } from "mongoose";

export enum ContactPriority {
  STANDARD = "standard",
  URGENT = "urgent",
  CRITICAL = "critical",
}

export enum ContactStatus {
  NEW = "NEW",
  IN_PROGRESS = "IN_PROGRESS",
  REPLIED = "REPLIED",
  RESOLVED = "RESOLVED",
  CLOSED = "CLOSED",
}

export enum ContactSubject {
  GENERAL = "general",
  RFQ = "rfq",
  SUPPORT = "support",
  PARTNERSHIP = "partnership",
  COMPLAINT = "complaint",
}

export interface IContactReply {
  message: string;
  repliedBy: Types.ObjectId;
  repliedByName: string;
  repliedAt: Date;
}

export interface IContact {
  _id?: Types.ObjectId;
  ticketNumber: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  subject: ContactSubject;
  message: string;
  priority: ContactPriority;
  status: ContactStatus;
  adminNote?: string;
  replies?: IContactReply[];
  assignedTo?: Types.ObjectId;
  resolvedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}