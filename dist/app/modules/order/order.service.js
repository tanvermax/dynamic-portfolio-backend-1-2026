"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OrderService = void 0;
// order.service.ts
const sendEmail_1 = require("../../utils/sendEmail");
const order_model_1 = require("./order.model");
const generateTrackingId = () => `EK-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
const createOrderIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const trackingId = generateTrackingId();
    const orderData = Object.assign(Object.assign({}, payload), { trackingId, status: "Pending", paymentStatus: "Pending" });
    console.log("📦 Creating order:", orderData);
    const result = yield order_model_1.OrderModel.create(orderData);
    // ✅ অর্ডার তৈরি হওয়ার পর ইমেইল পাঠান
    try {
        // ✅ ১. ইউজারকে কনফার্মেশন ইমেইল
        yield (0, sendEmail_1.sendOrderConfirmation)(result);
        console.log("✅ User confirmation email sent");
        // ✅ ২. অ্যাডমিনকে নোটিফিকেশন ইমেইল
        yield (0, sendEmail_1.sendAdminNotification)(result);
        console.log("✅ Admin notification email sent");
    }
    catch (emailError) {
        console.error("❌ Email sending failed:", emailError);
        // ইমেইল ফেল করলেও অর্ডার তৈরি হবে
    }
    return result;
});
const getAllOrdersFromDB = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_model_1.OrderModel.find()
        .sort({ createdAt: -1 });
    return result;
});
const getSingleOrderFromDB = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_model_1.OrderModel.findById(id);
    return result;
});
const updateOrderInDB = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_model_1.OrderModel.findByIdAndUpdate(id, { $set: payload }, { new: true, runValidators: true });
    return result;
});
const deleteOrderFromDB = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_model_1.OrderModel.findByIdAndDelete(id);
    return result;
});
exports.OrderService = {
    createOrderIntoDB,
    getAllOrdersFromDB,
    getSingleOrderFromDB,
    updateOrderInDB,
    deleteOrderFromDB,
};
