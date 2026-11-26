import express from "express";
import { ProjectController } from "./project.controller";

const router = express.Router();

router.get("/", ProjectController.getAll);
router.post("/",  ProjectController.create);
router.patch("/:id",  ProjectController.update);
router.delete("/:id",  ProjectController.remove);

export const ProjectRoutes = router;