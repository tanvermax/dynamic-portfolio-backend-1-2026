// src/modules/category/category.service.ts
import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { ICategory } from "./category.interface";
import { Category } from "./category.model";
import { Subcategory } from "../subcategory/subcategory.model";
import { Product } from "../product/product.model";

// 📝 Create Category
const createCategory = async (payload: Partial<ICategory>) => {
  const isExist = await Category.findOne({ name: payload.name });
  if (isExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "Category already exists!");
  }
  
  const result = await Category.create(payload);
  return result;
};

// 📋 Get all categories (with subcategory count)
const getAllCategories = async (includeInactive = false) => {
  const filter: any = {};
  if (!includeInactive) {
    filter.isActive = true;
  }
  
  const categories = await Category.find(filter).sort({ order: 1, createdAt: -1 });
  
  // 🔥 Add subcategory count to each category
  const categoriesWithCount = await Promise.all(
    categories.map(async (cat) => {
      const subcategoryCount = await Subcategory.countDocuments({
        categoryId: cat._id,
        isActive: true,
      });
      const productCount = await Product.countDocuments({
        categoryId: cat._id,
      });
      return {
        ...cat.toObject(),
        subcategoryCount,
        productCount,
      };
    })
  );
  
  return categoriesWithCount;
};

// 🔍 Get single category by ID
const getCategoryById = async (id: string) => {
  const category = await Category.findById(id);
  if (!category) {
    throw new AppError(httpStatus.NOT_FOUND, "Category not found");
  }
  return category;
};

// 🔍 Get category by slug (with subcategories)
const getCategoryBySlug = async (slug: string) => {
  const category = await Category.findOne({ slug });
  if (!category) {
    throw new AppError(httpStatus.NOT_FOUND, "Category not found");
  }
  
  // 🔥 Get subcategories of this category
  const subcategories = await Subcategory.find({
    categoryId: category._id,
    isActive: true,
  }).sort({ order: 1 });
  
  return {
    ...category.toObject(),
    subcategories,
  };
};

// ✏️ Update Category
const updateCategory = async (id: string, payload: Partial<ICategory>) => {
  const category = await Category.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });
  
  if (!category) {
    throw new AppError(httpStatus.NOT_FOUND, "Category not found");
  }
  return category;
};

// 🗑️ Delete Category (soft delete)
const deleteCategory = async (id: string) => {
  // 🔥 Check if has subcategories
  const subcategoryCount = await Subcategory.countDocuments({ categoryId: id });
  if (subcategoryCount > 0) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      `Cannot delete. This category has ${subcategoryCount} subcategories. Delete them first.`
    );
  }
  
  const category = await Category.findByIdAndDelete(id);
  if (!category) {
    throw new AppError(httpStatus.NOT_FOUND, "Category not found");
  }
  return category;
};

export const categoryService = {
  createCategory,
  getAllCategories,
  getCategoryById,
  getCategoryBySlug,
  updateCategory,
  deleteCategory,
};