import express from "express";
import { ContactController } from "./contact.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", ContactController.getContact);
router.patch("/", authMiddleware, ContactController.updateContact);

export const ContactRoutes = router;