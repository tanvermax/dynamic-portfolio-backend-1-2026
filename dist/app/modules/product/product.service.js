"use strict";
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
// Slug generator utility
const createSlug = (title) => {
    return title
        .toLowerCase()
        .replace(/[^a-z0-9 -]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-") + "-" + Date.now().toString().slice(-4);
};
const createProduct = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isSkuExist = yield product_model_1.Product.findOne({ sku: payload.sku });
    if (isSkuExist) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Product with this SKU already exists!");
    }
    payload.slug = createSlug(payload.title);
    const result = yield product_model_1.Product.create(payload);
    return result;
});
const getAllProducts = (query) => __awaiter(void 0, void 0, void 0, function* () {
    const { searchTerm, category, brand, minPrice, maxPrice, page = 1, limit = 10, sortBy = "createdAt", sortOrder = "desc" } = query;
    const filter = { isAvailable: true };
    // Text Search
    if (searchTerm) {
        filter.$or = [
            { title: { $regex: searchTerm, $options: "i" } },
            { category: { $regex: searchTerm, $options: "i" } },
            { brand: { $regex: searchTerm, $options: "i" } },
            { sku: { $regex: searchTerm, $options: "i" } },
        ];
    }
    if (category)
        filter.category = category;
    if (brand)
        filter.brand = brand;
    // Price Filtering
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
const getSingleProductById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const product = yield product_model_1.Product.findById(id);
    if (!product) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Product not found");
    }
    return product;
});
const getSingleProductBySlug = (slug) => __awaiter(void 0, void 0, void 0, function* () {
    const product = yield product_model_1.Product.findOne({ slug });
    if (!product) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Product not found");
    }
    return product;
});
const updateProduct = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    if (payload.title) {
        payload.slug = createSlug(payload.title);
    }
    const updatedProduct = yield product_model_1.Product.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
    if (!updatedProduct) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Product not found to update");
    }
    return updatedProduct;
});
const deleteProduct = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const deletedProduct = yield product_model_1.Product.findByIdAndUpdate(id, { isAvailable: false }, { new: true });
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
