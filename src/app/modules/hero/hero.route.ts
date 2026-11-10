import express from "express";
import { HeroController } from "./hero.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", HeroController.getHero);
router.patch("/", authMiddleware, HeroController.updateHero);
router.delete("/", authMiddleware, HeroController.deleteHero);  // ✅ নতুন

export const HeroRoutes = router;