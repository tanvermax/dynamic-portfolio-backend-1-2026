// src/modules/user/user.route.ts
import { Router } from "express";
import { userController } from "./user.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { Role } from "./user.interface";
import { validateRequest } from "../../middleware/validationRequest";
import { createUserZodSchema, updateMeZodSchema } from "./user.validation";

const router = Router();

// Public
router.post(
  "/register",
  validateRequest(createUserZodSchema),
  userController.createUser
);

// User
router.get("/me", cheakAuth(...Object.values(Role)), userController.getMe);
router.patch(
  "/me",
  cheakAuth(...Object.values(Role)),
  validateRequest(updateMeZodSchema),
  userController.updateMe
);

// ============================================
// 🔥 ADMIN ROUTES
// ============================================
router.get(
  "/all",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  userController.getAllUsers
);

router.get(
  "/:id",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  userController.getUserById
);

router.patch(
  "/:id",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  userController.updateUser
);

router.patch(
  "/:id/role",
  // cheakAuth(Role.SUPER_ADMIN),
  userController.changeUserRole
);

router.patch(
  "/:id/status",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  userController.changeUserStatus
);

router.delete(
  "/:id",
  // cheakAuth(Role.SUPER_ADMIN),
  userController.deleteUser
);

export const UserRoutes = router;