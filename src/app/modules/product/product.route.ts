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
import { multerUpload } from "../../config/multer.config";

const router = Router();

// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.get("/", productController.getAllProducts);

// ============================================
// 🔐 ADMIN ROUTES
// ============================================
router.post(
  "/create",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  multerUpload.array("files", 5),   // 🔥 আপনার existing multerUpload
  validateRequest(createProductZodSchema),
  productController.createProduct
);

router.patch(
  "/:id",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  multerUpload.array("files", 5),   // 🔥 Existing middleware
  validateRequest(updateProductZodSchema),
  productController.updateProduct
);

router.delete(
  "/:id",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  productController.deleteProduct
);

// ============================================
// ⚠️ DYNAMIC ROUTE (সবার শেষে)
// ============================================
router.get("/:identifier", productController.getSingleProduct);

export const ProductRoutes = router;