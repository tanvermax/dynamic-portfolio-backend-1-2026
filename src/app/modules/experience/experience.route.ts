import express from "express";
import { ExperienceController } from "./experience.controller";

const router = express.Router();

router.get("/", ExperienceController.getAll);
router.post("/",  ExperienceController.create);
router.patch("/:id",  ExperienceController.update);
router.delete("/:id",  ExperienceController.remove);

export const ExperienceRoutes = router;