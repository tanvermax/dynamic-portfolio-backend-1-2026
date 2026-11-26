import express from "express";
import { HeroController } from "./hero.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", HeroController.getHero);
router.patch("/", HeroController.updateHero);
router.delete("/",  HeroController.deleteHero);  // ✅ নতুন

export const HeroRoutes = router;