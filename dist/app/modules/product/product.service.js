"use strict";
// src/modules/product/product.service.ts
// শুধু rest of the code থাকবে
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.productService = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const product_model_1 = require("./product.model");
const category_model_1 = require("../category/category.model");
const subcategory_model_1 = require("../subcategory/subcategory.model");
// Slug generator
const createSlug = (name) => {
    return (name
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") +
        "-" +
        Date.now().toString().slice(-4));
};
// 📝 Create Product
const createProduct = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    if (payload.sku) {
        const isSkuExist = yield product_model_1.Product.findOne({ sku: payload.sku });
        if (isSkuExist) {
            throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Product with this SKU already exists!");
        }
    }
    const category = yield category_model_1.Category.findById(payload.categoryId);
    if (!category) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Category not found");
    }
    const subcategory = yield subcategory_model_1.Subcategory.findById(payload.subcategoryId);
    if (!subcategory) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Subcategory not found");
    }
    if (subcategory.categoryId.toString() !== ((_a = payload.categoryId) === null || _a === void 0 ? void 0 : _a.toString())) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Subcategory does not belong to the selected category");
    }
    payload.slug = createSlug(payload.name);
    const result = yield product_model_1.Product.create(payload);
    return result;
});
// 📋 Get All Products (with filters)
const getAllProducts = (query) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm, categoryId, subcategoryId, brand, minPrice, maxPrice, inStock, isFeatured, page = 1, limit = 10, sortBy = "createdAt", sortOrder = "desc", includeInactive, } = query;
    const filter = { isDeleted: false };
    if (includeInactive !== "true")
        filter.isActive = true;
    if (searchTerm) {
        filter.$or = [
            { name: { $regex: searchTerm, $options: "i" } },
            { shortDescription: { $regex: searchTerm, $options: "i" } },
            { sku: { $regex: searchTerm, $options: "i" } },
            { brand: { $regex: searchTerm, $options: "i" } },
        ];
    }
    if (categoryId)
        filter.categoryId = categoryId;
    if (subcategoryId)
        filter.subcategoryId = subcategoryId;
    if (brand)
        filter.brand = brand;
    if (inStock === "true")
        filter.isInStock = true;
    if (isFeatured === "true")
        filter.isFeatured = true;
    if (minPrice || maxPrice) {
        filter.price = {};
        if (minPrice)
            filter.price.$gte = Number(minPrice);
        if (maxPrice)
            filter.price.$lte = Number(maxPrice);
    }
    const skip = (Number(page) - 1) * Number(limit);
    const sortConditions = {};
    sortConditions[sortBy] = sortOrder === "asc" ? 1 : -1;
    const products = yield product_model_1.Product.find(filter)
        .populate("categoryId", "name slug")
        .populate("subcategoryId", "name slug")
        .sort(sortConditions)
        .skip(skip)
        .limit(Number(limit));
    const total = yield product_model_1.Product.countDocuments(filter);
    return {
        meta: {
            page: Number(page),
            limit: Number(limit),
            total,
            totalPage: Math.ceil(total / Number(limit)),
        },
        data: products,
    };
});
// 🔍 Get by ID
const getSingleProductById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const product = yield product_model_1.Product.findById(id)
        .populate("categoryId", "name slug")
        .populate("subcategoryId", "name slug");
    if (!product)
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Product not found");
    return product;
});
// 🔍 Get by Slug
const getSingleProductBySlug = (slug) => __awaiter(void 0, void 0, void 0, function* () {
    const product = yield product_model_1.Product.findOne({ slug })
        .populate("categoryId", "name slug")
        .populate("subcategoryId", "name slug");
    if (!product)
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Product not found");
    return product;
});
// ✏️ Update Product
const updateProduct = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (payload.name) {
        payload.slug = createSlug(payload.name);
    }
    if (payload.subcategoryId && payload.categoryId) {
        const subcategory = yield subcategory_model_1.Subcategory.findById(payload.subcategoryId);
        if (!subcategory) {
            throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Subcategory not found");
        }
        if (subcategory.categoryId.toString() !== payload.categoryId.toString()) {
            throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Subcategory does not belong to the selected category");
        }
    }
    const updatedProduct = yield product_model_1.Product.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    })
        .populate("categoryId", "name slug")
        .populate("subcategoryId", "name slug");
    if (!updatedProduct) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Product not found to update");
    }
    return updatedProduct;
});
// 🗑️ Delete Product (Soft Delete)
const deleteProduct = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const deletedProduct = yield product_model_1.Product.findByIdAndUpdate(id, { isDeleted: true, isActive: false }, { new: true });
    if (!deletedProduct) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Product not found");
    }
    return deletedProduct;
});
exports.productService = {
    createProduct,
    getAllProducts,
    getSingleProductById,
    getSingleProductBySlug,
    updateProduct,
    deleteProduct,
};
