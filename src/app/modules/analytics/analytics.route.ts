import { Router } from "express";
import { analyticsController } from "./analytics.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { Role } from "../user/user.interface";

const router = Router();

router.get(
  "/dashboard-stats",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  analyticsController.getAdminDashboardStats
);

export const AnalyticsRoutes = router;