// src/modules/analytics/analytics.route.ts
import { Router } from "express";
import { AnalyticsController } from "./analytics.controller";

const router = Router();

router.get("/dashboard", AnalyticsController.getDashboardStats);

export const AnalyticsRoute = router;