import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { IProduct } from "./product.interface";
import { Product } from "./product.model";

// Slug generator utility
const createSlug = (title: string) => {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9 -]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-") + "-" + Date.now().toString().slice(-4);
};

const createProduct = async (payload: IProduct) => {
  const isSkuExist = await Product.findOne({ sku: payload.sku });
  if (isSkuExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "Product with this SKU already exists!");
  }

  payload.slug = createSlug(payload.title);
  const result = await Product.create(payload);
  return result;
};

const getAllProducts = async (query: Record<string, unknown>) => {
  const { searchTerm, category, brand, minPrice, maxPrice, page = 1, limit = 10, sortBy = "createdAt", sortOrder = "desc" } = query;

  const filter: Record<string, unknown> = { isAvailable: true };

  // Text Search
  if (searchTerm) {
    filter.$or = [
      { title: { $regex: searchTerm, $options: "i" } },
      { category: { $regex: searchTerm, $options: "i" } },
      { brand: { $regex: searchTerm, $options: "i" } },
      { sku: { $regex: searchTerm, $options: "i" } },
    ];
  }

  if (category) filter.category = category;
  if (brand) filter.brand = brand;

  // Price Filtering
  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) (filter.price as Record<string, unknown>).$gte = Number(minPrice);
    if (maxPrice) (filter.price as Record<string, unknown>).$lte = Number(maxPrice);
  }

  const skip = (Number(page) - 1) * Number(limit);
  const sortConditions: Record<string, 1 | -1> = {};
  sortConditions[sortBy as string] = sortOrder === "asc" ? 1 : -1;

  const products = await Product.find(filter)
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

const getSingleProductById = async (id: string) => {
  const product = await Product.findById(id);
  if (!product) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found");
  }
  return product;
};

const getSingleProductBySlug = async (slug: string) => {
  const product = await Product.findOne({ slug });
  if (!product) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found");
  }
  return product;
};

const updateProduct = async (id: string, payload: Partial<IProduct>) => {
  if (payload.title) {
    payload.slug = createSlug(payload.title);
  }

  const updatedProduct = await Product.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  });

  if (!updatedProduct) {
    throw new AppError(httpStatus.NOT_FOUND, "Product not found to update");
  }
  return updatedProduct;
};

const deleteProduct = async (id: string) => {
  const deletedProduct = await Product.findByIdAndUpdate(
    id,
    { isAvailable: false },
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