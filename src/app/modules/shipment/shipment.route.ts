import { Router } from "express";
import { shipmentController } from "./shipment.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { validateRequest } from "../../middleware/validationRequest";
import { Role } from "../user/user.interface";
import {
  createShipmentZodSchema,
  updateShipmentStatusZodSchema,
  updateShipmentZodSchema,
} from "./shipment.validation";

const router = Router();

// ============================================
// 🔓 PUBLIC — Track by tracking ID
// ============================================
router.get("/track/:trackingId", shipmentController.getByTrackingId);

// ============================================
// 🔐 ADMIN — Specific routes আগে
// ============================================
router.get(
  "/all",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  shipmentController.getAllShipments
);

router.get(
  "/stats",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  shipmentController.getShipmentStats
);

router.post(
  "/create",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  // validateRequest(createShipmentZodSchema),
  shipmentController.createShipment
);

// ============================================
// ⚠️ DYNAMIC routes (সবার শেষে)
// ============================================
router.get(
  "/:id",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  shipmentController.getById
);

router.patch(
  "/:id/status",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  // validateRequest(updateShipmentStatusZodSchema),
  shipmentController.updateShipmentStatus
);

router.patch(
  "/:id",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  // validateRequest(updateShipmentZodSchema),
  shipmentController.updateShipment
);

router.delete(
  "/:id",
  cheakAuth(Role.SUPER_ADMIN),
  shipmentController.deleteShipment
);

export const ShipmentRoutes = router;