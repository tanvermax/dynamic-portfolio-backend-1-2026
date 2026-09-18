// src/modules/contact/contact.service.ts
import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { IContact, ContactStatus } from "./contact.interface";
import { Contact } from "./contact.model";

// 📝 Create Contact
const createContact = async (payload: Partial<IContact>) => {
  const result = await Contact.create(payload);
  return result;
};

// 📋 Get all contacts (Admin)
const getAllContacts = async (query: any = {}) => {
  const { status, priority, search } = query;
  
  const filter: any = {};
  if (status) filter.status = status;
  if (priority) filter.priority = priority;
  
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { company: { $regex: search, $options: "i" } },
      { ticketNumber: { $regex: search, $options: "i" } },
    ];
  }
  
  const result = await Contact.find(filter).sort({ createdAt: -1 });
  return result;
};

// 🔍 Get Contact By ID
const getContactById = async (id: string) => {
  const result = await Contact.findById(id);
  if (!result) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact not found");
  }
  return result;
};

// 📊 Get Contact Stats
const getContactStats = async () => {
  const total = await Contact.countDocuments();
  const newCount = await Contact.countDocuments({ status: ContactStatus.NEW });
  const inProgress = await Contact.countDocuments({
    status: ContactStatus.IN_PROGRESS,
  });
  const replied = await Contact.countDocuments({ status: ContactStatus.REPLIED });
  const resolved = await Contact.countDocuments({
    status: ContactStatus.RESOLVED,
  });
  const critical = await Contact.countDocuments({
    priority: "critical",
  });
  
  return {
    total,
    newCount,
    inProgress,
    replied,
    resolved,
    critical,
  };
};

// 🔄 Update Contact Status
const updateContactStatus = async (
  id: string,
  payload: { status: ContactStatus; adminNote?: string }
) => {
  const contact = await Contact.findById(id);
  if (!contact) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact not found");
  }
  
  contact.status = payload.status;
  if (payload.adminNote) contact.adminNote = payload.adminNote;
  if (payload.status === ContactStatus.RESOLVED) {
    contact.resolvedAt = new Date();
  }
  
  await contact.save();
  return contact;
};

// 💬 Reply to Contact
const replyToContact = async (
  id: string,
  payload: { message: string; repliedBy?: string; repliedByName?: string }
) => {
  const contact = await Contact.findById(id);
  if (!contact) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact not found");
  }
  
  if (!contact.replies) contact.replies = [];
  
  contact.replies.push({
    message: payload.message,
    repliedBy: payload.repliedBy as any,
    repliedByName: payload.repliedByName || "Admin",
    repliedAt: new Date(),
  });
  
  contact.status = ContactStatus.REPLIED;
  
  await contact.save();
  return contact;
};

// 🗑️ Delete Contact
const deleteContact = async (id: string) => {
  const contact = await Contact.findByIdAndDelete(id);
  if (!contact) {
    throw new AppError(httpStatus.NOT_FOUND, "Contact not found");
  }
  return contact;
};

export const contactService = {
  createContact,
  getAllContacts,
  getContactById,
  getContactStats,
  updateContactStatus,
  replyToContact,
  deleteContact,
};