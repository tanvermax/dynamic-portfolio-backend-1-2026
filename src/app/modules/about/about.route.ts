import express from "express";
import { AboutController } from "./about.controller";

const router = express.Router();

router.get("/", AboutController.getAbout);
router.patch("/", AboutController.updateAbout);

export const AboutRoutes = router;