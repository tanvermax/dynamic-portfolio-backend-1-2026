import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { analyticsService } from "./analytics.service";

const getAdminDashboardStats = catchAsync(async (req: Request, res: Response) => {
  const result = await analyticsService.getAdminDashboardStats();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Admin dashboard analytics fetched successfully",
    data: result,
  });
});

export const analyticsController = {
  getAdminDashboardStats,
};