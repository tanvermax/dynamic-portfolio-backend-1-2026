// src/modules/subcategory/subcategory.service.ts
import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { ISubcategory } from "./subcategory.interface";
import { Subcategory } from "./subcategory.model";
import { Category } from "../category/category.model";
import { Product } from "../product/product.model";

// 📝 Create Subcategory
const createSubcategory = async (payload: Partial<ISubcategory>) => {
  // 🔥 Check if parent category exists
  const category = await Category.findById(payload.categoryId);
  if (!category) {
    throw new AppError(httpStatus.NOT_FOUND, "Parent category not found");
  }
  
  const result = await Subcategory.create(payload);
  return result;
};

// 📋 Get all subcategories (optionally filter by categoryId)
const getAllSubcategories = async (query: any = {}) => {
  const { categoryId, includeInactive } = query;
  
  const filter: any = {};
  if (categoryId) filter.categoryId = categoryId;
  if (includeInactive !== "true") filter.isActive = true;
  
  const subcategories = await Subcategory.find(filter)
    .populate("categoryId", "name slug")
    .sort({ order: 1, createdAt: -1 });
  
  // 🔥 Add product count
  const withProductCount = await Promise.all(
    subcategories.map(async (sub) => {
      const productCount = await Product.countDocuments({
        subcategoryId: sub._id,
      });
      return {
        ...sub.toObject(),
        productCount,
      };
    })
  );
  
  return withProductCount;
};

// 🔍 Get subcategories by category ID
const getSubcategoriesByCategory = async (categoryId: string) => {
  const subcategories = await Subcategory.find({
    categoryId,
    isActive: true,
  }).sort({ order: 1 });
  
  return subcategories;
};

// 🔍 Get single subcategory by ID
const getSubcategoryById = async (id: string) => {
  const subcategory = await Subcategory.findById(id).populate(
    "categoryId",
    "name slug"
  );
  if (!subcategory) {
    throw new AppError(httpStatus.NOT_FOUND, "Subcategory not found");
  }
  return subcategory;
};

// 🔍 Get by slug
const getSubcategoryBySlug = async (slug: string, categoryId?: string) => {
  const filter: any = { slug };
  if (categoryId) filter.categoryId = categoryId;
  
  const subcategory = await Subcategory.findOne(filter).populate(
    "categoryId",
    "name slug"
  );
  if (!subcategory) {
    throw new AppError(httpStatus.NOT_FOUND, "Subcategory not found");
  }
  return subcategory;
};

// ✏️ Update Subcategory
const updateSubcategory = async (id: string, payload: Partial<ISubcategory>) => {
  const subcategory = await Subcategory.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  
  if (!subcategory) {
    throw new AppError(httpStatus.NOT_FOUND, "Subcategory not found");
  }
  return subcategory;
};

// 🗑️ Delete Subcategory
const deleteSubcategory = async (id: string) => {
  // 🔥 Check if has products
  const productCount = await Product.countDocuments({ subcategoryId: id });
  if (productCount > 0) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Cannot delete. This subcategory has ${productCount} products. Delete them first.`
    );
  }
  
  const subcategory = await Subcategory.findByIdAndDelete(id);
  if (!subcategory) {
    throw new AppError(httpStatus.NOT_FOUND, "Subcategory not found");
  }
  return subcategory;
};

export const subcategoryService = {
  createSubcategory,
  getAllSubcategories,
  getSubcategoriesByCategory,
  getSubcategoryById,
  getSubcategoryBySlug,
  updateSubcategory,
  deleteSubcategory,
};