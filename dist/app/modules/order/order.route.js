"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderRoutes = void 0;
const express_1 = require("express");
const order_controller_1 = require("./order.controller");
const cheakAuth_1 = require("../../middleware/cheakAuth");
const validationRequest_1 = require("../../middleware/validationRequest");
const user_interface_1 = require("../user/user.interface");
const order_validation_1 = require("./order.validation");
const router = (0, express_1.Router)();
// ============================================
// 👤 BUYER ROUTES
// ============================================
router.post("/create", (0, cheakAuth_1.cheakAuth)(...Object.values(user_interface_1.Role)), (0, validationRequest_1.validateRequest)(order_validation_1.createOrderZodSchema), order_controller_1.orderController.createOrder);
router.get("/me", (0, cheakAuth_1.cheakAuth)(...Object.values(user_interface_1.Role)), order_controller_1.orderController.getMyOrders);
// ============================================
// 🔓 PUBLIC (order number দিয়ে track)
// ============================================
router.get("/track/:orderNumber", order_controller_1.orderController.getOrderByNumber);
// ============================================
// 🔐 ADMIN ROUTES (specific আগে!)
// ============================================
router.get("/all", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), order_controller_1.orderController.getAllOrders);
router.get("/stats", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), order_controller_1.orderController.getOrderStats);
// ============================================
// ⚠️ DYNAMIC ROUTES (সবার শেষে)
// ============================================
router.get("/:id", (0, cheakAuth_1.cheakAuth)(...Object.values(user_interface_1.Role)), order_controller_1.orderController.getOrderById);
router.patch("/:id/status", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), (0, validationRequest_1.validateRequest)(order_validation_1.updateOrderStatusZodSchema), order_controller_1.orderController.updateOrderStatus);
router.patch("/:id/payment", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), (0, validationRequest_1.validateRequest)(order_validation_1.recordPaymentZodSchema), order_controller_1.orderController.recordPayment);
router.patch("/:id", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), (0, validationRequest_1.validateRequest)(order_validation_1.updateOrderZodSchema), order_controller_1.orderController.updateOrder);
router.patch("/:id/link-shipment", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), order_controller_1.orderController.linkShipment);
router.patch("/:id/cancel", (0, cheakAuth_1.cheakAuth)(...Object.values(user_interface_1.Role)), (0, validationRequest_1.validateRequest)(order_validation_1.cancelOrderZodSchema), order_controller_1.orderController.cancelOrder);
router.delete("/:id", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.SUPER_ADMIN), order_controller_1.orderController.deleteOrder);
exports.OrderRoutes = router;
