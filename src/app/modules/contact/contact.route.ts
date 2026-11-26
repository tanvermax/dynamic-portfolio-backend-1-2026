import express from "express";
import { ContactController } from "./contact.controller";

const router = express.Router();

router.get("/", ContactController.getContact);
router.patch("/",  ContactController.updateContact);

export const ContactRoutes = router;