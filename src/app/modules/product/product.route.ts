import { Router } from "express";
import { productController } from "./product.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { validateRequest } from "../../middleware/validationRequest";
import { Role } from "../user/user.interface";
import { createProductZodSchema, updateProductZodSchema } from "./product.validation";

const router = Router();

// Public Routes
router.get("/", productController.getAllProducts);
router.get("/:identifier", productController.getSingleProduct);

// Admin Only Routes
router.post(
  "/",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(createProductZodSchema),
  productController.createProduct
);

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