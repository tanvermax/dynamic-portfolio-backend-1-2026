import express from "express";
import { BlogController } from "./blog.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

router.get("/", BlogController.getAll);
router.post("/", authMiddleware, BlogController.create);
router.patch("/:id", authMiddleware, BlogController.update);
router.delete("/:id", authMiddleware, BlogController.remove);

export const BlogRoutes = router;