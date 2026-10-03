// src/modules/product/product.controller.ts
import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { productService } from "./product.service";

// 📝 Create Product
const createProduct = catchAsync(async (req: Request, res: Response) => {
  // 🔥 multer-storage-cloudinary automatically upload করে
  // প্রতিটি file.path এ Cloudinary URL আছে
  const files = req.files as Express.Multer.File[];
  const imageUrls = files ? files.map((file) => file.path) : [];

  // 🔥 Frontend থেকে existingImages (edit mode এ)
  let existingImages: string[] = [];
  if (req.body.existingImages) {
    try {
      existingImages = JSON.parse(req.body.existingImages);
    } catch {
      existingImages = [];
    }
  }

  // 🔥 Payload
  const payload = {
    ...req.body,
    images: [...existingImages, ...imageUrls],
  };

  console.log("payload",payload);

  const result = await productService.createProduct(payload);

  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Product created successfully",
    data: result,
  });
});

// 📋 Get All Products
const getAllProducts = catchAsync(async (req: Request, res: Response) => {
  const result = await productService.getAllProducts(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Products fetched successfully",
    meta: result.meta,
    data: result.data,
  });
});

// 🔍 Get Single Product
const getSingleProduct = catchAsync(async (req: Request, res: Response) => {
  const { identifier } = req.params;
  const isMongoId = /^[0-9a-fA-F]{24}$/.test(identifier);
  const result = isMongoId
    ? await productService.getSingleProductById(identifier)
    : await productService.getSingleProductBySlug(identifier);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Product details retrieved successfully",
    data: result,
  });
});




// src/modules/product/product.controller.ts

const updateProduct = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const files = req.files as Express.Multer.File[];
  const newImageUrls = files ? files.map((file) => file.path) : [];

  // 🔥 DB থেকে পুরনো product আনুন
  const existingProduct = await productService.getSingleProductById(id);
  if (!existingProduct) {
    return sendResponse(res, {
      statusCode: httpStatus.NOT_FOUND,
      success: false,
      message: "Product not found",
      data: null,
    });
  }

  // 🔥 existingImages parse করুন
  let existingImages: string[] = [];

  if (req.body.existingImages) {
    try {
      const parsed = JSON.parse(req.body.existingImages);
      existingImages = Array.isArray(parsed) ? parsed : [];
      console.log("✅ existingImages from frontend:", existingImages);
    } catch (e) {
      console.error("❌ Failed to parse existingImages:", e);
      existingImages = existingProduct.images || [];
    }
  } else {
    // 🔥 🔥 KEY FIX: না আসলে DB থেকে আনুন
    existingImages = existingProduct.images || [];
    console.log("⚠️ existingImages missing — using DB images:", existingImages);
  }

  // 🔥 Final images
  const finalImages = [...existingImages, ...newImageUrls];

  const payload = {
    ...req.body,
    images: finalImages,
  };

  // 🔥 existingImages cleanup
  delete payload.existingImages;

  const result = await productService.updateProduct(id, payload);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Product updated successfully",
    data: result,
  });
});

// 🗑️ Delete Product
const deleteProduct = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await productService.deleteProduct(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Product deleted successfully",
    data: result,
  });
});

export const productController = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};