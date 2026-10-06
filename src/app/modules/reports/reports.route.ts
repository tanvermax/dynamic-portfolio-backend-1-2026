// src/modules/reports/reports.route.ts
import { Router } from "express";
import { reportsController } from "./reports.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { Role } from "../user/user.interface";

const router = Router();

router.get(
  "/",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  reportsController.getReport
);

export const ReportsRoutes = router;