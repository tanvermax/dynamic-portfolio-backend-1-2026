import { Router } from "express";
import { trackingController } from "./tracking.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { Role } from "../user/user.interface";
import { validateRequest } from "../../middleware/validationRequest";
import { createShipmentZodSchema, updateShipmentStatusZodSchema } from "./tracking.validation";

const router = Router();

// Public Tracking Route (No Auth Required)
router.get("/track/:trackingId", trackingController.getShipmentByTrackingId);

// Admin Only Routes
router.post(
  "/create",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(createShipmentZodSchema),
  trackingController.createShipment
);

router.patch(
  "/update-status/:trackingId",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(updateShipmentStatusZodSchema),
  trackingController.updateShipmentStatus
);

export const TrackingRoutes = router;