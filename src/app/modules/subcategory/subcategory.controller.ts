// src/modules/subcategory/subcategory.controller.ts
import { Request, Response } from "express";
import httpStatus from "http-status-codes";
import { catchAsync } from "../../utils/catchAsync";
import { sendResponse } from "../../utils/sendresponse";
import { subcategoryService } from "./subcategory.service";

// 📝 Create
const createSubcategory = catchAsync(async (req: Request, res: Response) => {
  const result = await subcategoryService.createSubcategory(req.body);
  sendResponse(res, {
    statusCode: httpStatus.CREATED,
    success: true,
    message: "Subcategory created successfully",
    data: result,
  });
});

// 📋 Get all (with optional categoryId filter)
const getAllSubcategories = catchAsync(async (req: Request, res: Response) => {
  const result = await subcategoryService.getAllSubcategories(req.query);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Subcategories retrieved successfully",
    data: result,
  });
});

// 🔍 Get by Category
const getSubcategoriesByCategory = catchAsync(
  async (req: Request, res: Response) => {
    const { categoryId } = req.params;
    const result = await subcategoryService.getSubcategoriesByCategory(categoryId);
    sendResponse(res, {
      statusCode: httpStatus.OK,
      success: true,
      message: "Subcategories retrieved successfully",
      data: result,
    });
  }
);

// 🔍 Get by ID
const getSubcategoryById = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await subcategoryService.getSubcategoryById(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Subcategory retrieved successfully",
    data: result,
  });
});

// ✏️ Update
const updateSubcategory = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await subcategoryService.updateSubcategory(id, req.body);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Subcategory updated successfully",
    data: result,
  });
});

// 🗑️ Delete
const deleteSubcategory = catchAsync(async (req: Request, res: Response) => {
  const { id } = req.params;
  await subcategoryService.deleteSubcategory(id);
  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: "Subcategory deleted successfully",
    data: null,
  });
});

export const subcategoryController = {
  createSubcategory,
  getAllSubcategories,
  getSubcategoriesByCategory,
  getSubcategoryById,
  updateSubcategory,
  deleteSubcategory,
};