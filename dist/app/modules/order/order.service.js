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
const order_model_1 = require("./order.model");
const generateTrackingId = () => `EK-${Date.now()}-${Math.floor(1000 + Math.random() * 9000)}`;
const createOrderIntoDB = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const trackingId = generateTrackingId();
    const orderData = Object.assign(Object.assign({}, payload), { trackingId, status: "Pending", paymentStatus: "Pending" });
    const result = yield order_model_1.OrderModel.create(orderData);
    return result;
});
// ✅১. এখানে populate('orderedItems.product') যোগ করা হয়েছে
const getAllOrdersFromDB = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_model_1.OrderModel.find()
        .populate({
        path: "orderedItems.product",
        select: "name productImages price slug", // প্রোডাক্টের যে যে তথ্য ফ্রন্টএন্ডে লাগবে
    })
        .sort({ createdAt: -1 });
    return result;
});
// ✅২. সিঙ্গেল অর্ডারেও populate করা হয়েছে
const getSingleOrderFromDB = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_model_1.OrderModel.findById(id).populate({
        path: "orderedItems.product",
        select: "name productImages price slug",
    });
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
