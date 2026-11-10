import express from "express";
import { SkillController } from "./skill.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", SkillController.getAll);
router.post("/", authMiddleware, SkillController.create);
router.patch("/:id", authMiddleware, SkillController.update);
router.delete("/:id", authMiddleware, SkillController.remove);

export const SkillRoutes = router;