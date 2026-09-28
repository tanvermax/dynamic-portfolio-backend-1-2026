// src/modules/subcategory/subcategory.route.ts
import { Router } from "express";
import { subcategoryController } from "./subcategory.controller";
import { validateRequest } from "../../middleware/validationRequest";
import {
  createSubcategoryZodSchema,
  updateSubcategoryZodSchema,
} from "./subcategory.validation";

const router = Router();

// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.get("/", subcategoryController.getAllSubcategories);
router.get(
  "/by-category/:categoryId",
  subcategoryController.getSubcategoriesByCategory
);

// ============================================
// 🔐 ADMIN ROUTES
// ============================================
router.post(
  "/create",
//   validateRequest(createSubcategoryZodSchema),
  subcategoryController.createSubcategory
);

router.patch(
  "/:id",
  validateRequest(updateSubcategoryZodSchema),
  subcategoryController.updateSubcategory
);

router.delete("/:id", subcategoryController.deleteSubcategory);

// ============================================
// ⚠️ DYNAMIC ROUTE (সবার শেষে)
// ============================================
router.get("/:id", subcategoryController.getSubcategoryById);

export const SubcategoryRoutes = router;