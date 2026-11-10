import express from "express";
import { ProjectController } from "./project.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", ProjectController.getAll);
router.post("/", authMiddleware, ProjectController.create);
router.patch("/:id", authMiddleware, ProjectController.update);
router.delete("/:id", authMiddleware, ProjectController.remove);

export const ProjectRoutes = router;