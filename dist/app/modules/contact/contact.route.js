"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactRoutes = void 0;
// src/modules/contact/contact.route.ts
const express_1 = require("express");
const contact_controller_1 = require("./contact.controller");
const router = (0, express_1.Router)();
// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.post("/create", 
//   validateRequest(createContactZodSchema),
contact_controller_1.contactController.createContact);
// ============================================
// 🔐 ADMIN ROUTES (specific আগে)
// ============================================
router.get("/all", contact_controller_1.contactController.getAllContacts);
router.get("/stats", contact_controller_1.contactController.getContactStats);
// ============================================
// ⚠️ DYNAMIC ROUTES (সবার শেষে)
// ============================================
router.get("/:id", contact_controller_1.contactController.getContactById);
router.patch("/:id/status", contact_controller_1.contactController.updateContactStatus);
router.post("/:id/reply", contact_controller_1.contactController.replyToContact);
router.delete("/:id", contact_controller_1.contactController.deleteContact);
exports.ContactRoutes = router;
