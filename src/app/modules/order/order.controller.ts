import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { orderService } from "./order.service";

// ============================================
// 📝 CREATE ORDER (Buyer)
// ============================================
const createOrder = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload & { name?: string };

  console.log("req.body",req.body);
  const result = await orderService.createOrder(
    { ...req.body, userId: user?.userId },
    user?.userId
  );

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Order placed successfully",
    data: result,
  });
});

// ============================================
// 📋 GET ALL ORDERS (Admin)
// ============================================
const getAllOrders = catchAsync(async (req: Request, res: Response) => {
  const result = await orderService.getAllOrders(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Orders retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

// ============================================
// 👤 GET MY ORDERS (Buyer)
// ============================================
const getMyOrders = catchAsync(async (req: Request, res: Response) => {
  const user = req.user as JwtPayload;
  const result = await orderService.getUserOrders(user.userId, req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Your orders retrieved successfully",
    meta: result.meta,
    data: result.data,
  });
});

// ============================================
// 🔍 GET BY ID
// ============================================
const getOrderById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await orderService.getOrderById(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order retrieved successfully",
    data: result,
  });
});

// ============================================
// 🔍 GET BY ORDER NUMBER
// ============================================
const getOrderByNumber = catchAsync(async (req: Request, res: Response) => {
  const { orderNumber } = req.params;
  const result = await orderService.getOrderByNumber(orderNumber);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order retrieved successfully",
    data: result,
  });
});

// ============================================
// 🔄 UPDATE STATUS (Admin)
// ============================================
const updateOrderStatus = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as JwtPayload & { name?: string };

  const result = await orderService.updateOrderStatus(
    id,
    req.body,
    user?.userId,
    user?.name
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order status updated successfully",
    data: result,
  });
});

// ============================================
// 💰 RECORD PAYMENT (Admin)
// ============================================
const recordPayment = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as JwtPayload;

  const result = await orderService.recordPayment(id, req.body, user?.userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Payment recorded successfully",
    data: result,
  });
});

// ============================================
// 📝 UPDATE ORDER (Admin)
// ============================================
const updateOrder = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const user = req.user as JwtPayload;

  const result = await orderService.updateOrder(id, req.body, user?.userId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order updated successfully",
    data: result,
  });
});

// ============================================
// 🔗 LINK SHIPMENT
// ============================================
const linkShipment = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { trackingId } = req.body;

  const result = await orderService.linkShipment(id, trackingId);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Shipment linked successfully",
    data: result,
  });
});

// ============================================
// ❌ CANCEL ORDER
// ============================================
const cancelOrder = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const { reason } = req.body;
  const user = req.user as JwtPayload & { name?: string };

  const result = await orderService.cancelOrder(
    id,
    reason,
    user?.userId,
    user?.name
  );

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order cancelled successfully",
    data: result,
  });
});

// ============================================
// 🗑️ DELETE
// ============================================
const deleteOrder = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await orderService.deleteOrder(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order deleted successfully",
    data: null,
  });
});

// ============================================
// 📊 STATS
// ============================================
const getOrderStats = catchAsync(async (req: Request, res: Response) => {
  const result = await orderService.getOrderStats();
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Order stats retrieved successfully",
    data: result,
  });
});

export const orderController = {
  createOrder,
  getAllOrders,
  getMyOrders,
  getOrderById,
  getOrderByNumber,
  updateOrderStatus,
  recordPayment,
  updateOrder,
  linkShipment,
  cancelOrder,
  deleteOrder,
  getOrderStats,
};