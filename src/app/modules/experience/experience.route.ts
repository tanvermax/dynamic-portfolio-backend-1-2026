import express from "express";
import { ExperienceController } from "./experience.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", ExperienceController.getAll);
router.post("/", authMiddleware, ExperienceController.create);
router.patch("/:id", authMiddleware, ExperienceController.update);
router.delete("/:id", authMiddleware, ExperienceController.remove);

export const ExperienceRoutes = router;