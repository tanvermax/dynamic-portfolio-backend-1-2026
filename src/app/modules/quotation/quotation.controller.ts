import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { quotationService } from "./quotation.service";

const requestQuotation = catchAsync(async (req: Request, res: Response) => {
  const result = await quotationService.requestQuotation(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Quotation request submitted successfully",
    data: result,
  });
});

const getAllQuotations = catchAsync(async (req: Request, res: Response) => {
  const result = await quotationService.getAllQuotations();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Quotations retrieved successfully",
    data: result,
  });
});

const respondToQuotation = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await quotationService.respondToQuotation(id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Quotation updated successfully",
    data: result,
  });
});

export const quotationController = {
  requestQuotation,
  getAllQuotations,
  respondToQuotation,
};