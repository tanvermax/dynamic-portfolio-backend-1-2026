import { Request, Response, NextFunction } from "express";
import { OfferService } from "./offer.service";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import httpStatus from "http-status";
import { StatusCodes } from "http-status-codes";

// ✅ অফার তৈরি
const createOffer = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const offer = await OfferService.createOffer(req.body);

    sendResponse(res, {
      statusCode: httpStatus.CREATED,
      success: true,
      message: "অফার সফলভাবে তৈরি হয়েছে",
      data: offer,
    });
  }
);

// ✅ সব অফার
const getAllOffers = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const result = await OfferService.getAllOffers(req.query as Record<string, string>);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "অফার সমূহ সফলভাবে আনা হয়েছে",
      data: result.data,
      meta: result.meta,
    });
  }
);

const getOfferBySlug = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { slug } = req.params;
    
    console.log("📡 Received slug:", slug); // ডিবাগ
    
    // ✅ স্লাগ ভ্যালিডেশন
    if (!slug || slug === "undefined") {
      return sendResponse(res, {
        statusCode: StatusCodes.BAD_REQUEST,
        success: false,
        message: "স্লাগ প্রয়োজন",
        data: null,
      });
    }
    
    const offer = await OfferService.getOfferBySlug(slug);
    
    sendResponse(res, {
      statusCode: StatusCodes.OK,
      success: true,
      message: "অফার সফলভাবে আনা হয়েছে",
      data: offer,
    });
  }
);

// ✅ আইডি দিয়ে অফার
const getOfferById = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const offer = await OfferService.getOfferById(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "অফার সফলভাবে আনা হয়েছে",
      data: offer,
    });
  }
);

// ✅ অফার আপডেট
const updateOffer = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    const offer = await OfferService.updateOffer(id, req.body);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "অফার সফলভাবে আপডেট করা হয়েছে",
      data: offer,
    });
  }
);

// ✅ অফার ডিলিট
const deleteOffer = catchAsync(
  async (req: Request, res: Response, next: NextFunction) => {
    const { id } = req.params;
    await OfferService.deleteOffer(id);

    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "অফার সফলভাবে ডিলিট করা হয়েছে",
      data: null,
    });
  }
);

export const OfferController = {
  createOffer,
  getAllOffers,
  getOfferBySlug,
  getOfferById,
  updateOffer,
  deleteOffer,
};