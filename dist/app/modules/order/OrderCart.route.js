"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderRoute = void 0;
const express_1 = require("express");
const Order_controller_1 = require("./Order.controller");
const router = (0, express_1.Router)();
// ১. নতুন অর্ডার তৈরি করার এন্ডপয়েন্ট (POST)
router.post("/create-order", Order_controller_1.OrderController.createOrder);
// ২. সব অর্ডারের লিস্ট দেখার এন্ডপয়েন্ট (GET)
router.get("/", Order_controller_1.OrderController.getAllOrders);
// ৩. নির্দিষ্ট একটি অর্ডারের ডিটেইলস দেখার এন্ডপয়েন্ট (GET)
router.get("/:id", Order_controller_1.OrderController.getSingleOrder);
// ৪. অর্ডারের কোনো তথ্য বা স্ট্যাটাস (যেমন Shipped/Completed) আপডেট করার এন্ডপয়েন্ট (PATCH/PUT)
router.patch("/:id", Order_controller_1.OrderController.updateOrder);
// ৫. সিস্টেম থেকে কোনো অর্ডার মুছে ফেলার এন্ডপয়েন্ট (DELETE)
router.delete("/:id", Order_controller_1.OrderController.deleteOrder);
exports.OrderRoute = router;
