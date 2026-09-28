// src/modules/product/product.route.ts
import { Router } from "express";
import { productController } from "./product.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { validateRequest } from "../../middleware/validationRequest";
import { Role } from "../user/user.interface";
import {
  createProductZodSchema,
  updateProductZodSchema,
} from "./product.validation";

const router = Router();

// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.get("/", productController.getAllProducts);

// ============================================
// 🔐 ADMIN ROUTES (specific আগে)
// ============================================
router.post(
  "/create",   // 🔥 "/create" route use করুন, "/" নয়
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(createProductZodSchema),
  productController.createProduct
);

// ============================================
// ⚠️ DYNAMIC ROUTES (সবার শেষে)
// ============================================
router.get("/:identifier", productController.getSingleProduct);

router.patch(
  "/:id",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(updateProductZodSchema),
  productController.updateProduct
);

router.delete(
  "/:id",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  productController.deleteProduct
);

export const ProductRoutes = router;