import { Router } from "express";
import { orderController } from "./order.controller";
import { cheakAuth } from "../../middleware/cheakAuth";
import { validateRequest } from "../../middleware/validationRequest";
import { Role } from "../user/user.interface";
import {
  createOrderZodSchema,
  updateOrderStatusZodSchema,
  recordPaymentZodSchema,
  updateOrderZodSchema,
  cancelOrderZodSchema,
} from "./order.validation";

const router = Router();

// ============================================
// 👤 BUYER ROUTES
// ============================================
router.post(
  "/create",
  // cheakAuth(...Object.values(Role)),
  // validateRequest(createOrderZodSchema),
  orderController.createOrder
);

router.get(
  "/me",
  cheakAuth(...Object.values(Role)),
  orderController.getMyOrders
);

// ============================================
// 🔓 PUBLIC (order number দিয়ে track)
// ============================================
router.get("/track/:orderNumber", orderController.getOrderByNumber);

// ============================================
// 🔐 ADMIN ROUTES (specific আগে!)
// ============================================
router.get(
  "/all",
  // cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  orderController.getAllOrders
);

router.get(
  "/stats",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  orderController.getOrderStats
);

// ============================================
// ⚠️ DYNAMIC ROUTES (সবার শেষে)
// ============================================
router.get(
  "/:id",
  cheakAuth(...Object.values(Role)),
  orderController.getOrderById
);

router.patch(
  "/:id/status",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(updateOrderStatusZodSchema),
  orderController.updateOrderStatus
);

router.patch(
  "/:id/payment",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(recordPaymentZodSchema),
  orderController.recordPayment
);

router.patch(
  "/:id",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  validateRequest(updateOrderZodSchema),
  orderController.updateOrder
);

router.patch(
  "/:id/link-shipment",
  cheakAuth(Role.ADMIN, Role.SUPER_ADMIN),
  orderController.linkShipment
);

router.patch(
  "/:id/cancel",
  cheakAuth(...Object.values(Role)),
  validateRequest(cancelOrderZodSchema),
  orderController.cancelOrder
);

router.delete(
  "/:id",
  cheakAuth(Role.SUPER_ADMIN),
  orderController.deleteOrder
);

export const OrderRoutes = router;