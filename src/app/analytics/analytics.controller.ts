// src/modules/analytics/analytics.controller.ts
import { Request, Response, NextFunction } from "express";
import { AnalyticsService } from "./analytics.service";
import { StatusCodes } from "http-status-codes";
import { sendResponse } from "../utils/sendresponse";
import { catchAsync } from "../utils/catchAsync";

const getDashboardStats = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const stats = await AnalyticsService.getDashboardStats();

    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "Dashboard stats retrieved successfully",
      data: stats,
    });
  }
);

export const AnalyticsController = {
  getDashboardStats,
};