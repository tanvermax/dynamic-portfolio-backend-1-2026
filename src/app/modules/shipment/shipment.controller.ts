import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { shipmentService } from "./shipment.service";

// 📝 Create (Admin)
const createShipment = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload & { name?: string };
  const result = await shipmentService.createShipment(
    req.body,
    user?.userId,
    user?.name
  );
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Shipment created successfully",
    data: result,
  });
});

// 📋 Get all (Admin)
const getAllShipments = catchAsync(async (req: Request, res: Response) => {
  const result = await shipmentService.getAllShipments(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipments retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

// 🔍 Get by tracking (Public + User)
const getByTrackingId = catchAsync(async (req: Request, res: Response) => {
  const { trackingId } = req.params;
  const result = await shipmentService.getByTrackingId(trackingId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment retrieved successfully",
    data: result,
  });
});

// 🔍 Get by ID (Admin)
const getById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await shipmentService.getById(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment retrieved successfully",
    data: result,
  });
});

// 🔄 Update status (Admin)
const updateShipmentStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as JwtPayload & { name?: string };
  const result = await shipmentService.updateShipmentStatus(
    id,
    req.body,
    user?.userId,
    user?.name
  );
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment status updated successfully",
    data: result,
  });
});

// ✏️ Update (Admin)
const updateShipment = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as JwtPayload;
  const result = await shipmentService.updateShipment(id, req.body, user?.userId);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment updated successfully",
    data: result,
  });
});

// 🗑️ Delete (Admin)
const deleteShipment = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await shipmentService.deleteShipment(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment deleted successfully",
    data: null,
  });
});

// 📊 Stats (Admin)
const getShipmentStats = catchAsync(async (req: Request, res: Response) => {
  const result = await shipmentService.getShipmentStats();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment stats retrieved successfully",
    data: result,
  });
});

export const shipmentController = {
  createShipment,
  getAllShipments,
  getByTrackingId,
  getById,
  updateShipmentStatus,
  updateShipment,
  deleteShipment,
  getShipmentStats,
};