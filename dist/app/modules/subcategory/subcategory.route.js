"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SubcategoryRoutes = void 0;
// src/modules/subcategory/subcategory.route.ts
const express_1 = require("express");
const subcategory_controller_1 = require("./subcategory.controller");
const validationRequest_1 = require("../../middleware/validationRequest");
const subcategory_validation_1 = require("./subcategory.validation");
const router = (0, express_1.Router)();
// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.get("/", subcategory_controller_1.subcategoryController.getAllSubcategories);
router.get("/by-category/:categoryId", subcategory_controller_1.subcategoryController.getSubcategoriesByCategory);
// ============================================
// 🔐 ADMIN ROUTES
// ============================================
router.post("/create", (0, validationRequest_1.validateRequest)(subcategory_validation_1.createSubcategoryZodSchema), subcategory_controller_1.subcategoryController.createSubcategory);
router.patch("/:id", (0, validationRequest_1.validateRequest)(subcategory_validation_1.updateSubcategoryZodSchema), subcategory_controller_1.subcategoryController.updateSubcategory);
router.delete("/:id", subcategory_controller_1.subcategoryController.deleteSubcategory);
// ============================================
// ⚠️ DYNAMIC ROUTE (সবার শেষে)
// ============================================
router.get("/:id", subcategory_controller_1.subcategoryController.getSubcategoryById);
exports.SubcategoryRoutes = router;
