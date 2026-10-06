"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShipmentRoutes = void 0;
const express_1 = require("express");
const shipment_controller_1 = require("./shipment.controller");
const cheakAuth_1 = require("../../middleware/cheakAuth");
const user_interface_1 = require("../user/user.interface");
const router = (0, express_1.Router)();
// ============================================
// 🔓 PUBLIC — Track by tracking ID
// ============================================
router.get("/track/:trackingId", shipment_controller_1.shipmentController.getByTrackingId);
// ============================================
// 🔐 ADMIN — Specific routes আগে
// ============================================
router.get("/all", 
// cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
shipment_controller_1.shipmentController.getAllShipments);
router.get("/stats", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), shipment_controller_1.shipmentController.getShipmentStats);
router.post("/create", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), 
// validateRequest(createShipmentZodSchema),
shipment_controller_1.shipmentController.createShipment);
// ============================================
// ⚠️ DYNAMIC routes (সবার শেষে)
// ============================================
router.get("/:id", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), shipment_controller_1.shipmentController.getById);
router.patch("/:id/status", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), 
// validateRequest(updateShipmentStatusZodSchema),
shipment_controller_1.shipmentController.updateShipmentStatus);
router.patch("/:id", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), 
// validateRequest(updateShipmentZodSchema),
shipment_controller_1.shipmentController.updateShipment);
router.delete("/:id", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.SUPER_ADMIN), shipment_controller_1.shipmentController.deleteShipment);
exports.ShipmentRoutes = router;
