"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ReportsRoutes = void 0;
// src/modules/reports/reports.route.ts
const express_1 = require("express");
const reports_controller_1 = require("./reports.controller");
const cheakAuth_1 = require("../../middleware/cheakAuth");
const user_interface_1 = require("../user/user.interface");
const router = (0, express_1.Router)();
router.get("/", (0, cheakAuth_1.cheakAuth)(user_interface_1.Role.ADMIN, user_interface_1.Role.SUPER_ADMIN), reports_controller_1.reportsController.getReport);
exports.ReportsRoutes = router;
