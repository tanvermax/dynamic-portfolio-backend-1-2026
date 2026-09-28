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
exports.categoryService = void 0;
// src/modules/category/category.service.ts
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const category_model_1 = require("./category.model");
const subcategory_model_1 = require("../subcategory/subcategory.model");
const product_model_1 = require("../product/product.model");
// 📝 Create Category
const createCategory = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isExist = yield category_model_1.Category.findOne({ name: payload.name });
    if (isExist) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "Category already exists!");
    }
    const result = yield category_model_1.Category.create(payload);
    return result;
});
// 📋 Get all categories (with subcategory count)
const getAllCategories = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (includeInactive = false) {
    const filter = {};
    if (!includeInactive) {
        filter.isActive = true;
    }
    const categories = yield category_model_1.Category.find(filter).sort({ order: 1, createdAt: -1 });
    // 🔥 Add subcategory count to each category
    const categoriesWithCount = yield Promise.all(categories.map((cat) => __awaiter(void 0, void 0, void 0, function* () {
        const subcategoryCount = yield subcategory_model_1.Subcategory.countDocuments({
            categoryId: cat._id,
            isActive: true,
        });
        const productCount = yield product_model_1.Product.countDocuments({
            categoryId: cat._id,
        });
        return Object.assign(Object.assign({}, cat.toObject()), { subcategoryCount,
            productCount });
    })));
    return categoriesWithCount;
});
// 🔍 Get single category by ID
const getCategoryById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_model_1.Category.findById(id);
    if (!category) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Category not found");
    }
    return category;
});
// 🔍 Get category by slug (with subcategories)
const getCategoryBySlug = (slug) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_model_1.Category.findOne({ slug });
    if (!category) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Category not found");
    }
    // 🔥 Get subcategories of this category
    const subcategories = yield subcategory_model_1.Subcategory.find({
        categoryId: category._id,
        isActive: true,
    }).sort({ order: 1 });
    return Object.assign(Object.assign({}, category.toObject()), { subcategories });
});
// ✏️ Update Category
const updateCategory = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const category = yield category_model_1.Category.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
    if (!category) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Category not found");
    }
    return category;
});
// 🗑️ Delete Category (soft delete)
const deleteCategory = (id) => __awaiter(void 0, void 0, void 0, function* () {
    // 🔥 Check if has subcategories
    const subcategoryCount = yield subcategory_model_1.Subcategory.countDocuments({ categoryId: id });
    if (subcategoryCount > 0) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `Cannot delete. This category has ${subcategoryCount} subcategories. Delete them first.`);
    }
    const category = yield category_model_1.Category.findByIdAndDelete(id);
    if (!category) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Category not found");
    }
    return category;
});
exports.categoryService = {
    createCategory,
    getAllCategories,
    getCategoryById,
    getCategoryBySlug,
    updateCategory,
    deleteCategory,
};
