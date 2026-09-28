// src/modules/product/product.service.ts
import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { IProduct } from "./product.interface";
import { Product } from "./product.model";
import { Category } from "../category/category.model";
import { Subcategory } from "../subcategory/subcategory.model";

// 🔥 Slug generator
const createSlug = (name: string) => {
  return (
    name
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") +
    "-" +
    Date.now().toString().slice(-4)
  );
};

// 📝 Create Product
const createProduct = async (payload: Partial<IProduct>) => {
  // 🔥 Check SKU if provided
  if (payload.sku) {
    const isSkuExist = await Product.findOne({ sku: payload.sku });
    if (isSkuExist) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Product with this SKU already exists!"
      );
    }
  }

  // 🔥 Validate Category exists
  const category = await Category.findById(payload.categoryId);
  if (!category) {
    throw new AppError(httpStatus.NOT_FOUND, "Category not found");
  }

  // 🔥 Validate Subcategory exists and belongs to that category
  const subcategory = await Subcategory.findById(payload.subcategoryId);
  if (!subcategory) {
    throw new AppError(httpStatus.NOT_FOUND, "Subcategory not found");
  }

  if (subcategory.categoryId.toString() !== payload.categoryId?.toString()) {
    throw new AppError(
      httpStatus.BAD_REQUEST,
      "Subcategory does not belong to the selected category"
    );
  }

  // 🔥 Generate slug
  payload.slug = createSlug(payload.name as string);

  const result = await Product.create(payload);
  return result;
};

// 📋 Get All Products (with filters)
const getAllProducts = async (query: Record<string, unknown>) => {
  const {
    searchTerm,
    categoryId,
    subcategoryId,
    brand,
    minPrice,
    maxPrice,
    inStock,
    isFeatured,
    page = 1,
    limit = 10,
    sortBy = "createdAt",
    sortOrder = "desc",
    includeInactive,
  } = query;

  const filter: Record<string, any> = {
    isDeleted: false,
  };

  // 🔥 Only active products for public
  if (includeInactive !== "true") {
    filter.isActive = true;
  }

  // 🔥 Search
  if (searchTerm) {
    filter.$or = [
      { name: { $regex: searchTerm, $options: "i" } },
      { shortDescription: { $regex: searchTerm, $options: "i" } },
      { description: { $regex: searchTerm, $options: "i" } },
      { sku: { $regex: searchTerm, $options: "i" } },
      { brand: { $regex: searchTerm, $options: "i" } },
      { tags: { $in: [new RegExp(searchTerm as string, "i")] } },
    ];
  }

  // 🔥 Category filter
  if (categoryId) filter.categoryId = categoryId;

  // 🔥 Subcategory filter
  if (subcategoryId) filter.subcategoryId = subcategoryId;

  // 🔥 Brand filter
  if (brand) filter.brand = brand;

  // 🔥 Stock filter
  if (inStock === "true") filter.isInStock = true;

  // 🔥 Featured filter
  if (isFeatured === "true") filter.isFeatured = true;

  // 🔥 Price filter
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  // 🔥 Pagination
  const skip = (Number(page) - 1) * Number(limit);

  // 🔥 Sorting
  const sortConditions: Record<string, 1 | -1> = {};
  sortConditions[sortBy as string] = sortOrder === "asc" ? 1 : -1;

  const products = await Product.find(filter)
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug")
    .sort(sortConditions)
    .skip(skip)
    .limit(Number(limit));

  const total = await Product.countDocuments(filter);

  return {
    meta: {
      page: Number(page),
      limit: Number(limit),
      total,
      totalPage: Math.ceil(total / Number(limit)),
    },
    data: products,
  };
};

// 🔍 Get Product by ID
const getSingleProductById = async (id: string) => {
  const product = await Product.findById(id)
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug");

  if (!product) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found");
  }
  return product;
};

// 🔍 Get Product by Slug
const getSingleProductBySlug = async (slug: string) => {
  const product = await Product.findOne({ slug })
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug");

  if (!product) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found");
  }
  return product;
};

// ✏️ Update Product
const updateProduct = async (id: string, payload: Partial<IProduct>) => {
  // 🔥 If name changed, regenerate slug
  if (payload.name) {
    payload.slug = createSlug(payload.name);
  }

  // 🔥 If subcategory changed, validate
  if (payload.subcategoryId && payload.categoryId) {
    const subcategory = await Subcategory.findById(payload.subcategoryId);
    if (!subcategory) {
      throw new AppError(httpStatus.NOT_FOUND, "Subcategory not found");
    }
    if (subcategory.categoryId.toString() !== payload.categoryId.toString()) {
      throw new AppError(
        httpStatus.BAD_REQUEST,
        "Subcategory does not belong to the selected category"
      );
    }
  }

  const updatedProduct = await Product.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  })
    .populate("categoryId", "name slug")
    .populate("subcategoryId", "name slug");

  if (!updatedProduct) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found to update");
  }
  return updatedProduct;
};

// 🗑️ Delete Product (Soft Delete)
const deleteProduct = async (id: string) => {
  const deletedProduct = await Product.findByIdAndUpdate(
    id,
    { isDeleted: true, isActive: false },
    { new: true }
  );

  if (!deletedProduct) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found");
  }
  return deletedProduct;
};

export const productService = {
  createProduct,
  getAllProducts,
  getSingleProductById,
  getSingleProductBySlug,
  updateProduct,
  deleteProduct,
};