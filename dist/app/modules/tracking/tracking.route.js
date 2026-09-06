"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackingRoutes = void 0;
const express_1 = require("express");
const tracking_controller_1 = require("./tracking.controller");
const cheakAuth_1 = require("../../middleware/cheakAuth");
const user_interface_1 = require("../user/user.interface");
const validationRequest_1 = require("../../middleware/validationRequest");
const tracking_validation_1 = require("./tracking.validation");
const router = (0, express_1.Router)();
// Public Tracking Route (No Auth Required)
router.get("/track/:trackingId", tracking_controller_1.trackingController.getShipmentByTrackingId);
// Admin Only Routes
router.post("/create", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), (0, validationRequest_1.validateRequest)(tracking_validation_1.createShipmentZodSchema), tracking_controller_1.trackingController.createShipment);
router.patch("/update-status/:trackingId", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), (0, validationRequest_1.validateRequest)(tracking_validation_1.updateShipmentStatusZodSchema), tracking_controller_1.trackingController.updateShipmentStatus);
exports.TrackingRoutes = router;
