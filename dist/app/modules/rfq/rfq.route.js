"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RFQRoutes = void 0;
// src/modules/rfq/rfq.route.ts
const express_1 = require("express");
const rfq_controller_1 = require("./rfq.controller");
const router = (0, express_1.Router)();
// 🔓 Public Routes
router.post("/create", rfq_controller_1.rfqController.createRFQ);
// 👤 User Routes
router.get("/user", rfq_controller_1.rfqController.getUserRFQs);
// 🔐 Admin Routes - ⚠️ SPECIFIC routes আগে রাখতে হবে!
router.get("/all", rfq_controller_1.rfqController.getAllRFQs);
// 🔥 FIX: /analytics এবং /stats অবশ্যই /:id এর আগে থাকতে হবে
router.get("/stats", rfq_controller_1.rfqController.getRFQStats);
router.get("/analytics", rfq_controller_1.rfqController.getRFQAnalytics); // ← এটাই আগে
// ⚠️ তারপর dynamic route /:id
router.get("/:id", rfq_controller_1.rfqController.getRFQById);
// Other routes
router.patch("/:id/status", rfq_controller_1.rfqController.updateRFQStatus);
router.patch("/:id/link-quotation", rfq_controller_1.rfqController.linkQuotationToRFQ);
router.delete("/:id", rfq_controller_1.rfqController.deleteRFQ);
exports.RFQRoutes = router;
