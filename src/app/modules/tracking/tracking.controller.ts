import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { trackingService } from "./tracking.service";

const createShipment = catchAsync(async (req: Request, res: Response) => {
  const result = await trackingService.createShipment(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Shipment tracking record created successfully",
    data: result,
  });
});

const getShipmentByTrackingId = catchAsync(async (req: Request, res: Response) => {
  const { trackingId } = req.params;
  const result = await trackingService.getShipmentByTrackingId(trackingId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Tracking details fetched successfully",
    data: result,
  });
});

const updateShipmentStatus = catchAsync(async (req: Request, res: Response) => {
  const { trackingId } = req.params;
  const result = await trackingService.updateShipmentStatus(trackingId, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment status updated successfully",
    data: result,
  });
});

export const trackingController = {
  createShipment,
  getShipmentByTrackingId,
  updateShipmentStatus,
};