import express from "express";
import { SkillController } from "./skill.controller";

const router = express.Router();

router.get("/", SkillController.getAll);
router.post("/",  SkillController.create);
router.patch("/:id", SkillController.update);
router.delete("/:id", SkillController.remove);

export const SkillRoutes = router;