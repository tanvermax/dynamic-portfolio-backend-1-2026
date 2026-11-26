"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageRoutes = void 0;
const express_1 = __importDefault(require("express"));
const message_controller_1 = require("./message.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const router = express_1.default.Router();
// Public route (কেউ লগইন ছাড়াই মেসেজ পাঠাতে পারবে)
router.post("/", message_controller_1.MessageController.createMessage);
// Protected route (শুধু অ্যাডমিন সব মেসেজ দেখতে পারবে)
router.get("/", authMiddleware_1.authMiddleware, message_controller_1.MessageController.getAllMessages);
exports.MessageRoutes = router;
