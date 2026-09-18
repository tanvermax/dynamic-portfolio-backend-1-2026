// src/modules/contact/contact.route.ts
import { Router } from "express";
import { contactController } from "./contact.controller";
import { validateRequest } from "../../middleware/validationRequest";


const router = Router();

// ============================================
// 🔓 PUBLIC ROUTES
// ============================================
router.post(
  "/create",
//   validateRequest(createContactZodSchema),
  contactController.createContact
);

// ============================================
// 🔐 ADMIN ROUTES (specific আগে)
// ============================================
router.get("/all", contactController.getAllContacts);
router.get("/stats", contactController.getContactStats);

// ============================================
// ⚠️ DYNAMIC ROUTES (সবার শেষে)
// ============================================
router.get("/:id", contactController.getContactById);
router.patch(
  "/:id/status",

  contactController.updateContactStatus
);
router.post(
  "/:id/reply",

  contactController.replyToContact
);
router.delete("/:id", contactController.deleteContact);

export const ContactRoutes = router;