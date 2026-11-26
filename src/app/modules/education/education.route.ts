import express from "express";
import { EducationController } from "./education.controller";

const router = express.Router();

router.get("/", EducationController.getAll);
router.post("/",  EducationController.create);
router.patch("/:id",  EducationController.update);
router.delete("/:id",  EducationController.remove);

export const EducationRoutes = router;