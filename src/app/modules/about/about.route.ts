import express from "express";
import { AboutController } from "./about.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", AboutController.getAbout);
router.patch("/", authMiddleware, AboutController.updateAbout);

export const AboutRoutes = router;