import express from "express";
import { MessageController } from "./message.controller";
import { authMiddleware } from "../../middleware/authMiddleware";

const router = express.Router();

// Public route (কেউ লগইন ছাড়াই মেসেজ পাঠাতে পারবে)
router.post("/", MessageController.createMessage);

// Protected route (শুধু অ্যাডমিন সব মেসেজ দেখতে পারবে)
router.get("/", authMiddleware, MessageController.getAllMessages);

export const MessageRoutes = router;