"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductRoutes = void 0;
const express_1 = require("express");
const product_controller_1 = require("./product.controller");
const cheakAuth_1 = require("../../middleware/cheakAuth");
const validationRequest_1 = require("../../middleware/validationRequest");
const user_interface_1 = require("../user/user.interface");
const product_validation_1 = require("./product.validation");
const router = (0, express_1.Router)();
// Public Routes
router.get("/", product_controller_1.productController.getAllProducts);
router.get("/:identifier", product_controller_1.productController.getSingleProduct);
// Admin Only Routes
router.post("/", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), (0, validationRequest_1.validateRequest)(product_validation_1.createProductZodSchema), product_controller_1.productController.createProduct);
router.patch("/:id", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), (0, validationRequest_1.validateRequest)(product_validation_1.updateProductZodSchema), product_controller_1.productController.updateProduct);
router.delete("/:id", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), product_controller_1.productController.deleteProduct);
exports.ProductRoutes = router;
