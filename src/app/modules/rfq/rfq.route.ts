// src/modules/rfq/rfq.route.ts
import { Router } from "express";
import { rfqController } from "./rfq.controller";

const router = Router();

// 🔓 Public Routes
router.post("/create", rfqController.createRFQ);

// 👤 User Routes
router.get("/user", rfqController.getUserRFQs);

// 🔐 Admin Routes - ⚠️ SPECIFIC routes আগে রাখতে হবে!
router.get("/all", rfqController.getAllRFQs);

// 🔥 FIX: /analytics এবং /stats অবশ্যই /:id এর আগে থাকতে হবে
router.get("/stats", rfqController.getRFQStats);
router.get("/analytics", rfqController.getRFQAnalytics);  // ← এটাই আগে

// ⚠️ তারপর dynamic route /:id
router.get("/:id", rfqController.getRFQById);

// Other routes
router.patch("/:id/status", rfqController.updateRFQStatus);
router.patch("/:id/link-quotation", rfqController.linkQuotationToRFQ);
router.delete("/:id", rfqController.deleteRFQ);

export const RFQRoutes = router;