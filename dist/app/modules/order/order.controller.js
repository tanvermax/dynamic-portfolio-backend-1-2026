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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendresponse_1 = require("../../utils/sendresponse");
const order_service_1 = require("./order.service");
// ============================================
// 📝 CREATE ORDER (Buyer)
// ============================================
const createOrder = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    console.log("req.body", req.body);
    const result = yield order_service_1.orderService.createOrder(Object.assign(Object.assign({}, req.body), { userId: user === null || user === void 0 ? void 0 : user.userId }), user === null || user === void 0 ? void 0 : user.userId);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.CREATED,
        success: true,
        message: "Order placed successfully",
        data: result,
    });
}));
// ============================================
// 📋 GET ALL ORDERS (Admin)
// ============================================
const getAllOrders = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_service_1.orderService.getAllOrders(req.query);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Orders retrieved successfully",
        meta: result.meta,
        data: result.data,
    });
}));
// ============================================
// 👤 GET MY ORDERS (Buyer)
// ============================================
const getMyOrders = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    const result = yield order_service_1.orderService.getUserOrders(user.userId, req.query);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Your orders retrieved successfully",
        meta: result.meta,
        data: result.data,
    });
}));
// ============================================
// 🔍 GET BY ID
// ============================================
const getOrderById = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield order_service_1.orderService.getOrderById(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Order retrieved successfully",
        data: result,
    });
}));
// ============================================
// 🔍 GET BY ORDER NUMBER
// ============================================
const getOrderByNumber = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { orderNumber } = req.params;
    const result = yield order_service_1.orderService.getOrderByNumber(orderNumber);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Order retrieved successfully",
        data: result,
    });
}));
// ============================================
// 🔄 UPDATE STATUS (Admin)
// ============================================
const updateOrderStatus = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = req.user;
    const result = yield order_service_1.orderService.updateOrderStatus(id, req.body, user === null || user === void 0 ? void 0 : user.userId, user === null || user === void 0 ? void 0 : user.name);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Order status updated successfully",
        data: result,
    });
}));
// ============================================
// 💰 RECORD PAYMENT (Admin)
// ============================================
const recordPayment = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = req.user;
    const result = yield order_service_1.orderService.recordPayment(id, req.body, user === null || user === void 0 ? void 0 : user.userId);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Payment recorded successfully",
        data: result,
    });
}));
// ============================================
// 📝 UPDATE ORDER (Admin)
// ============================================
const updateOrder = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = req.user;
    const result = yield order_service_1.orderService.updateOrder(id, req.body, user === null || user === void 0 ? void 0 : user.userId);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Order updated successfully",
        data: result,
    });
}));
// ============================================
// 🔗 LINK SHIPMENT
// ============================================
const linkShipment = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { trackingId } = req.body;
    const result = yield order_service_1.orderService.linkShipment(id, trackingId);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipment linked successfully",
        data: result,
    });
}));
// ============================================
// ❌ CANCEL ORDER
// ============================================
const cancelOrder = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const { reason } = req.body;
    const user = req.user;
    const result = yield order_service_1.orderService.cancelOrder(id, reason, user === null || user === void 0 ? void 0 : user.userId, user === null || user === void 0 ? void 0 : user.name);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Order cancelled successfully",
        data: result,
    });
}));
// ============================================
// 🗑️ DELETE
// ============================================
const deleteOrder = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    yield order_service_1.orderService.deleteOrder(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Order deleted successfully",
        data: null,
    });
}));
// ============================================
// 📊 STATS
// ============================================
const getOrderStats = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield order_service_1.orderService.getOrderStats();
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Order stats retrieved successfully",
        data: result,
    });
}));
exports.orderController = {
    createOrder,
    getAllOrders,
    getMyOrders,
    getOrderById,
    getOrderByNumber,
    updateOrderStatus,
    recordPayment,
    updateOrder,
    linkShipment,
    cancelOrder,
    deleteOrder,
    getOrderStats,
};
