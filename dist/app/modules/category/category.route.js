"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryRoutes = void 0;
// src/modules/category/category.route.ts
const express_1 = require("express");
const category_controller_1 = require("./category.controller");
const validationRequest_1 = require("../../middleware/validationRequest");
const category_validation_1 = require("./category.validation");
const router = (0, express_1.Router)();
// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.get("/", category_controller_1.categoryController.getAllCategories);
router.get("/slug/:slug", category_controller_1.categoryController.getCategoryBySlug);
// ============================================
// 🔐 ADMIN ROUTES
// ============================================
router.post("/create", (0, validationRequest_1.validateRequest)(category_validation_1.createCategoryZodSchema), category_controller_1.categoryController.createCategory);
router.patch("/:id", (0, validationRequest_1.validateRequest)(category_validation_1.updateCategoryZodSchema), category_controller_1.categoryController.updateCategory);
router.delete("/:id", category_controller_1.categoryController.deleteCategory);
// ============================================
// ⚠️ DYNAMIC ROUTE (সবার শেষে)
// ============================================
router.get("/:id", category_controller_1.categoryController.getCategoryById);
exports.CategoryRoutes = router;
