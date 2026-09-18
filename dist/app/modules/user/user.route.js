"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserRoutes = void 0;
// src/modules/user/user.route.ts
const express_1 = require("express");
const user_controller_1 = require("./user.controller");
const cheakAuth_1 = require("../../middleware/cheakAuth");
const user_interface_1 = require("./user.interface");
const validationRequest_1 = require("../../middleware/validationRequest");
const user_validation_1 = require("./user.validation");
const router = (0, express_1.Router)();
// Public
router.post("/register", (0, validationRequest_1.validateRequest)(user_validation_1.createUserZodSchema), user_controller_1.userController.createUser);
// User
router.get("/me", (0, cheakAuth_1.cheakAuth)(...Object.values(user_interface_1.Role)), user_controller_1.userController.getMe);
router.patch("/me", (0, cheakAuth_1.cheakAuth)(...Object.values(user_interface_1.Role)), (0, validationRequest_1.validateRequest)(user_validation_1.updateMeZodSchema), user_controller_1.userController.updateMe);
// ============================================
// 🔥 ADMIN ROUTES
// ============================================
router.get("/all", 
// cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
user_controller_1.userController.getAllUsers);
router.get("/:id", 
// cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
user_controller_1.userController.getUserById);
router.patch("/:id", 
// cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
user_controller_1.userController.updateUser);
router.patch("/:id/role", 
// cheakAuth(Role.SUPER_ADMIN),
user_controller_1.userController.changeUserRole);
router.patch("/:id/status", 
// cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
user_controller_1.userController.changeUserStatus);
router.delete("/:id", 
// cheakAuth(Role.SUPER_ADMIN),
user_controller_1.userController.deleteUser);
exports.UserRoutes = router;
