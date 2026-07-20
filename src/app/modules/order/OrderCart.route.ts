import { Router } from "express";
import { OrderController } from "./Order.controller";

const router = Router();

// ১. নতুন অর্ডার তৈরি করার এন্ডপয়েন্ট (POST)
router.post("/create-order", OrderController.createOrder);

// ২. সব অর্ডারের লিস্ট দেখার এন্ডপয়েন্ট (GET)
router.get("/", OrderController.getAllOrders);

// ৩. নির্দিষ্ট একটি অর্ডারের ডিটেইলস দেখার এন্ডপয়েন্ট (GET)
router.get("/:id", OrderController.getSingleOrder);

// ৪. অর্ডারের কোনো তথ্য বা স্ট্যাটাস (যেমন Shipped/Completed) আপডেট করার এন্ডপয়েন্ট (PATCH/PUT)
router.patch("/:id", OrderController.updateOrder);

// ৫. সিস্টেম থেকে কোনো অর্ডার মুছে ফেলার এন্ডপয়েন্ট (DELETE)
router.delete("/:id", OrderController.deleteOrder);

export const OrderRoute = router;