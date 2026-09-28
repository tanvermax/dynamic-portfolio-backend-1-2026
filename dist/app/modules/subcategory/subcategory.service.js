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
exports.subcategoryService = void 0;
// src/modules/subcategory/subcategory.service.ts
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const subcategory_model_1 = require("./subcategory.model");
const category_model_1 = require("../category/category.model");
const product_model_1 = require("../product/product.model");
// 📝 Create Subcategory
const createSubcategory = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    // 🔥 Check if parent category exists
    const category = yield category_model_1.Category.findById(payload.categoryId);
    if (!category) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Parent category not found");
    }
    const result = yield subcategory_model_1.Subcategory.create(payload);
    return result;
});
// 📋 Get all subcategories (optionally filter by categoryId)
const getAllSubcategories = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (query = {}) {
    const { categoryId, includeInactive } = query;
    const filter = {};
    if (categoryId)
        filter.categoryId = categoryId;
    if (includeInactive !== "true")
        filter.isActive = true;
    const subcategories = yield subcategory_model_1.Subcategory.find(filter)
        .populate("categoryId", "name slug")
        .sort({ order: 1, createdAt: -1 });
    // 🔥 Add product count
    const withProductCount = yield Promise.all(subcategories.map((sub) => __awaiter(void 0, void 0, void 0, function* () {
        const productCount = yield product_model_1.Product.countDocuments({
            subcategoryId: sub._id,
        });
        return Object.assign(Object.assign({}, sub.toObject()), { productCount });
    })));
    return withProductCount;
});
// 🔍 Get subcategories by category ID
const getSubcategoriesByCategory = (categoryId) => __awaiter(void 0, void 0, void 0, function* () {
    const subcategories = yield subcategory_model_1.Subcategory.find({
        categoryId,
        isActive: true,
    }).sort({ order: 1 });
    return subcategories;
});
// 🔍 Get single subcategory by ID
const getSubcategoryById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const subcategory = yield subcategory_model_1.Subcategory.findById(id).populate("categoryId", "name slug");
    if (!subcategory) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Subcategory not found");
    }
    return subcategory;
});
// 🔍 Get by slug
const getSubcategoryBySlug = (slug, categoryId) => __awaiter(void 0, void 0, void 0, function* () {
    const filter = { slug };
    if (categoryId)
        filter.categoryId = categoryId;
    const subcategory = yield subcategory_model_1.Subcategory.findOne(filter).populate("categoryId", "name slug");
    if (!subcategory) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Subcategory not found");
    }
    return subcategory;
});
// ✏️ Update Subcategory
const updateSubcategory = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const subcategory = yield subcategory_model_1.Subcategory.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
    if (!subcategory) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Subcategory not found");
    }
    return subcategory;
});
// 🗑️ Delete Subcategory
const deleteSubcategory = (id) => __awaiter(void 0, void 0, void 0, function* () {
    // 🔥 Check if has products
    const productCount = yield product_model_1.Product.countDocuments({ subcategoryId: id });
    if (productCount > 0) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `Cannot delete. This subcategory has ${productCount} products. Delete them first.`);
    }
    const subcategory = yield subcategory_model_1.Subcategory.findByIdAndDelete(id);
    if (!subcategory) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Subcategory not found");
    }
    return subcategory;
});
exports.subcategoryService = {
    createSubcategory,
    getAllSubcategories,
    getSubcategoriesByCategory,
    getSubcategoryById,
    getSubcategoryBySlug,
    updateSubcategory,
    deleteSubcategory,
};
