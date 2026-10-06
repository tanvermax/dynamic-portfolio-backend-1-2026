// src/modules/reports/reports.controller.ts
import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { reportsService } from "./reports.service";

const getReport = catchAsync(async (req: Request, res: Response) => {
  const result = await reportsService.getReport(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Report generated successfully",
    data: result,
  });
});

export const reportsController = {
  getReport,
};