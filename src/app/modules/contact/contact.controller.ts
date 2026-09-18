// src/modules/contact/contact.controller.ts
import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { contactService } from "./contact.service";

// 📝 Create Contact (Public)
const createContact = catchAsync(async (req: Request, res: Response) => {
  const result = await contactService.createContact(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Your inquiry has been submitted successfully",
    data: result,
  });
});

// 📋 Get all contacts (Admin)
const getAllContacts = catchAsync(async (req: Request, res: Response) => {
  const result = await contactService.getAllContacts(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Contacts retrieved successfully",
    data: result,
  });
});

// 🔍 Get Contact By ID
const getContactById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await contactService.getContactById(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Contact retrieved successfully",
    data: result,
  });
});

// 📊 Get Contact Stats
const getContactStats = catchAsync(async (req: Request, res: Response) => {
  const result = await contactService.getContactStats();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Contact stats retrieved successfully",
    data: result,
  });
});

// 🔄 Update Status
const updateContactStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await contactService.updateContactStatus(id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Contact status updated successfully",
    data: result,
  });
});

// 💬 Reply
const replyToContact = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as any;
  
  const result = await contactService.replyToContact(id, {
    message: req.body.message,
    repliedBy: user?.userId,
    repliedByName: user?.name || "Admin",
  });
  
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Reply sent successfully",
    data: result,
  });
});

// 🗑️ Delete
const deleteContact = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await contactService.deleteContact(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Contact deleted successfully",
    data: null,
  });
});

export const contactController = {
  createContact,
  getAllContacts,
  getContactById,
  getContactStats,
  updateContactStatus,
  replyToContact,
  deleteContact,
};