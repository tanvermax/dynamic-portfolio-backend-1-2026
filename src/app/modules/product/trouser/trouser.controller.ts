// trouser.controller.ts
import { Request, Response, NextFunction } from "express";
import { trouserService } from "./trouser.service";
import { catchAsync } from "../../../utils/catchAsync";
import { sendResponse } from "../../../utils/sendresponse";

const createTrouser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    const productImages = files?.productImages
      ? files.productImages.map((file) => file.path)
      : [];
    const sizeChartImage = files?.sizeChartImage?.[0]?.path || undefined;

    // ✅ ডেটা পার্সিং ঠিক করুন
    let bodyData;
    if (typeof req.body.data === "string") {
      bodyData = JSON.parse(req.body.data);
    } else {
      bodyData = req.body.data || req.body;
    }

    // ✅ ক্যাটাগরি চেক করুন
    console.log("📦 Received category:", bodyData.category); // ডিবাগ করুন

    const payload = {
      ...bodyData,
      productImages,
      sizeChartImage,
    };

    const trouser = await trouserService.createTrouser(payload);

    sendResponse(res, {
      statusCode: 201,
      message: "Trouser created successfully",
      success: true,
      data: trouser,
    });
  }
);

const getAllTrousers = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await trouserService.getAllTrousers(req.query as Record<string, string>);

    sendResponse(res, {
      statusCode: 200,
      message: "Trousers retrieved successfully",
      success: true,
      data: result.data,
      meta: result.meta,
    });
  }
);

// ✅ নতুন: ক্যাটাগরি ভিত্তিক প্রোডাক্ট আনা
const getTrousersByCategory = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { category } = req.params;
    const trousers = await trouserService.getTrousersByCategory(category);

    sendResponse(res, {
      statusCode: 200,
      message: `Trousers for category "${category}" retrieved successfully`,
      success: true,
      data: trousers,
    });
  }
);

// ✅ নতুন: সব ক্যাটাগরির তালিকা
const getAllCategories = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const categories = await trouserService.getAllCategories();

    sendResponse(res, {
      statusCode: 200,
      message: "Categories retrieved successfully",
      success: true,
      data: categories,
    });
  }
);

// ID দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserDetails = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const trouser = await trouserService.getTrouserDetails(req.params.id);

    sendResponse(res, {
      statusCode: 200,
      message: "Trouser details retrieved successfully",
      success: true,
      data: trouser,
    });
  }
);

// ✅ Slug দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserBySlug = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const trouser = await trouserService.getTrouserBySlug(req.params.slug);

    sendResponse(res, {
      statusCode: 200,
      message: "Trouser details retrieved successfully",
      success: true,
      data: trouser,
    });
  }
);

const updateTrouser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const files = req.files as { [fieldname: string]: Express.Multer.File[] };

    const productImages = files?.productImages
      ? files.productImages.map((file) => file.path)
      : undefined;
    const sizeChartImage = files?.sizeChartImage?.[0]?.path || undefined;

    const bodyData = typeof req.body.data === "string" ? JSON.parse(req.body.data) : req.body;

    const payload = {
      ...bodyData,
      ...(productImages && { productImages }),
      ...(sizeChartImage && { sizeChartImage }),
    };

    const updatedTrouser = await trouserService.updateTrouser(req.params.id, payload);

    sendResponse(res, {
      statusCode: 200,
      message: "Trouser updated successfully",
      success: true,
      data: updatedTrouser,
    });
  }
);

const deleteTrouser = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    await trouserService.deleteTrouser(req.params.id);

    sendResponse(res, {
      statusCode: 200,
      message: "Trouser deleted successfully",
      success: true,
      data: null,
    });
  }
);

export const TrouserController = {
  createTrouser,
  getAllTrousers,
  getTrousersByCategory, // ✅ নতুন
  getAllCategories,      // ✅ নতুন
  getTrouserDetails,
  getTrouserBySlug,
  updateTrouser,
  deleteTrouser,
};