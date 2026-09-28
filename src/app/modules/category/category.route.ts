// src/modules/category/category.route.ts
import { Router } from "express";
import { categoryController } from "./category.controller";
import { validateRequest } from "../../middleware/validationRequest";
import {
  createCategoryZodSchema,
  updateCategoryZodSchema,
} from "./category.validation";

const router = Router();

// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.get("/", categoryController.getAllCategories);
router.get("/slug/:slug", categoryController.getCategoryBySlug);

// ============================================
// 🔐 ADMIN ROUTES
// ============================================
router.post(
  "/create",
  validateRequest(createCategoryZodSchema),
  categoryController.createCategory
);

router.patch(
  "/:id",
  validateRequest(updateCategoryZodSchema),
  categoryController.updateCategory
);

router.delete("/:id", categoryController.deleteCategory);

// ============================================
// ⚠️ DYNAMIC ROUTE (সবার শেষে)
// ============================================
router.get("/:id", categoryController.getCategoryById);

export const CategoryRoutes = router;