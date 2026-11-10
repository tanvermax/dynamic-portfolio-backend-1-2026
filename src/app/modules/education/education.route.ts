import express from "express";
import { EducationController } from "./education.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", EducationController.getAll);
router.post("/", authMiddleware, EducationController.create);
router.patch("/:id", authMiddleware, EducationController.update);
router.delete("/:id", authMiddleware, EducationController.remove);

export const EducationRoutes = router;