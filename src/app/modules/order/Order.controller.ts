import type { Request, Response, NextFunction } from "express";
import { OrderService } from "./order.service";
import { StatusCodes } from "http-status-codes";

// Order.controller.ts

const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    console.log("📦 Order request body:", req.body); // ডিবাগ
    
    const orderData = req.body;
    const result = await OrderService.createOrderIntoDB(orderData);

    res.status(StatusCodes.CREATED).json({
      success: true,
      statusCode: StatusCodes.CREATED,
      message: "অর্ডারটি সফলভাবে সম্পন্ন হয়েছে!",
      data: result,
    });
  } catch (error: any) {
    console.error("❌ Order creation error:", error);
    res.status(StatusCodes.BAD_REQUEST).json({
      success: false,
      message: error.message || "অর্ডার তৈরি করতে ব্যর্থ",
      errors: error.errors,
    });
  }
};

// ... বাকি কন্ট্রোলার আগের মতো

const getAllOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await OrderService.getAllOrdersFromDB();

    res.status(StatusCodes.OK).json({
      success: true,
      statusCode: StatusCodes.OK,
      message: "সব অর্ডার সফলভাবে আনা হয়েছে",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getSingleOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await OrderService.getSingleOrderFromDB(id);

    if (!result) {
       res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        statusCode: StatusCodes.NOT_FOUND,
        message: "অর্ডারটি পাওয়া যায়নি",
      });
       return;
    }

    res.status(StatusCodes.OK).json({
      success: true,
      statusCode: StatusCodes.OK,
      message: "নির্দিষ্ট অর্ডারের বিবরণী সফলভাবে আনা হয়েছে",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const updatedData = req.body;
    const result = await OrderService.updateOrderInDB(id, updatedData);

    if (!result) {
       res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        statusCode: StatusCodes.NOT_FOUND,
        message: "আপডেট করার জন্য অর্ডারটি পাওয়া যায়নি",
      });
       return;
    }

    res.status(StatusCodes.OK).json({
      success: true,
      statusCode: StatusCodes.OK,
      message: "অর্ডারটি সফলভাবে আপডেট করা হয়েছে",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const result = await OrderService.deleteOrderFromDB(id);

    if (!result) {
       res.status(StatusCodes.NOT_FOUND).json({
        success: false,
        statusCode: StatusCodes.NOT_FOUND,
        message: "ডিলিট করার জন্য অর্ডারটি পাওয়া যায়নি",
      });
       return;
    }

    res.status(StatusCodes.OK).json({
      success: true,
      statusCode: StatusCodes.OK,
      message: "অর্ডারটি সফলভাবে ডিলিট করা হয়েছে",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const OrderController = {
  createOrder,
  getAllOrders,
  getSingleOrder,
  updateOrder,
  deleteOrder,
};