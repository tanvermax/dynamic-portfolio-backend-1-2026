import express from "express";
import { BlogController } from "./blog.controller";

const router = express.Router();

router.get("/", BlogController.getAll);
router.post("/",  BlogController.create);
router.patch("/:id",  BlogController.update);
router.delete("/:id",  BlogController.remove);

export const BlogRoutes = router;