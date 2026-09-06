import { Router } from "express";
import { userController } from "./user.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { Role } from "./user.interface";
import { validateRequest } from "../../middleware/validationRequest";
import { createUserZodSchema, updateMeZodSchema } from "./user.validation";

const router = Router();

router.post(
  "/register",
  validateRequest(createUserZodSchema),
  userController.createUser
);

router.get(
  "/me",
  cheakAuth(...Object.values(Role)),
  userController.getMe
);

router.patch(
  "/me",
  cheakAuth(...Object.values(Role)),
  validateRequest(updateMeZodSchema),
  userController.updateMe
);

export const UserRoutes = router;