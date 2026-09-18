// src/modules/rfq/rfq.controller.ts
import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { rfqService } from "./rfq.service";

// 📝 Create RFQ (User)
const createRFQ = catchAsync(async (req: Request, res: Response) => {
  const result = await rfqService.createRFQ(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "RFQ submitted successfully",
    data: result,
  });
});

// 📋 Get all RFQs (Admin)
const getAllRFQs = catchAsync(async (req: Request, res: Response) => {
  const result = await rfqService.getAllRFQs(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "RFQs retrieved successfully",
    data: result,
  });
});

// 👤 Get user's RFQs (User)
const getUserRFQs = catchAsync(async (req: Request, res: Response) => {
  const { email } = req.query;
  if (!email) {
    return sendResponse(res, {
      statusCode: httpStatus.BAD_REQUEST,
      success: false,
      message: "Email is required",
      data: null,
    });
  }
  const result = await rfqService.getUserRFQs(email as string);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "User RFQs retrieved successfully",
    data: result,
  });
});

// 🔍 Get single RFQ
const getRFQById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await rfqService.getRFQById(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "RFQ retrieved successfully",
    data: result,
  });
});

// 📊 Get RFQ stats (Admin Dashboard)
const getRFQStats = catchAsync(async (req: Request, res: Response) => {
  const result = await rfqService.getRFQStats();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "RFQ stats retrieved successfully",
    data: result,
  });
});

// ✅ Update RFQ status (Admin)
const updateRFQStatus = catchAsync(async (req: Request, res: Response) => {
const { id } = req.params;
  
console.log("🔍 ========== UPDATE RFQ STATUS ==========");
  console.log("🔍 Method:", req.method);
  console.log("🔍 URL:", req.originalUrl);
  console.log("🔍 Content-Type:", req.headers["content-type"]);
  console.log("🔍 Body:", req.body);
  console.log("🔍 Body Type:", typeof req.body);
  console.log("🔍 Params:", req.params);
  console.log("🔍 ========================================");

  const result = await rfqService.updateRFQStatus(id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "RFQ status updated successfully",
    data: result,
  });
});

// 🔗 Link Quotation to RFQ
const linkQuotationToRFQ = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await rfqService.linkQuotationToRFQ(id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Quotation linked to RFQ successfully",
    data: result,
  });
});

// 🗑️ Delete RFQ (Admin)
const deleteRFQ = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await rfqService.deleteRFQ(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "RFQ deleted successfully",
    data: result,
  });
});

const getRFQAnalytics = catchAsync(async (req: Request, res: Response) => {
  const { dateRange = "last30days" } = req.query;
  
  const result = await rfqService.getRFQAnalytics(dateRange as string);
  
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "RFQ analytics retrieved successfully",
    data: result,
  });
});


export const rfqController = {
  createRFQ,
  getRFQAnalytics,
  getAllRFQs,
  getUserRFQs,
  getRFQById,
  getRFQStats,
  updateRFQStatus,
  linkQuotationToRFQ,
  deleteRFQ,
};