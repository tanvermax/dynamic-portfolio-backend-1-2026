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
exports.OrderController = void 0;
const order_service_1 = require("./order.service");
const http_status_codes_1 = require("http-status-codes");
// Order.controller.ts
const createOrder = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        console.log("📦 Order request body:", req.body); // ডিবাগ
        const orderData = req.body;
        const result = yield order_service_1.OrderService.createOrderIntoDB(orderData);
        res.status(http_status_codes_1.StatusCodes.CREATED).json({
            success: true,
            statusCode: http_status_codes_1.StatusCodes.CREATED,
            message: "অর্ডারটি সফলভাবে সম্পন্ন হয়েছে!",
            data: result,
        });
    }
    catch (error) {
        console.error("❌ Order creation error:", error);
        res.status(http_status_codes_1.StatusCodes.BAD_REQUEST).json({
            success: false,
            message: error.message || "অর্ডার তৈরি করতে ব্যর্থ",
            errors: error.errors,
        });
    }
});
// ... বাকি কন্ট্রোলার আগের মতো
const getAllOrders = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield order_service_1.OrderService.getAllOrdersFromDB();
        res.status(http_status_codes_1.StatusCodes.OK).json({
            success: true,
            statusCode: http_status_codes_1.StatusCodes.OK,
            message: "সব অর্ডার সফলভাবে আনা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
});
const getSingleOrder = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const result = yield order_service_1.OrderService.getSingleOrderFromDB(id);
        if (!result) {
            res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({
                success: false,
                statusCode: http_status_codes_1.StatusCodes.NOT_FOUND,
                message: "অর্ডারটি পাওয়া যায়নি",
            });
            return;
        }
        res.status(http_status_codes_1.StatusCodes.OK).json({
            success: true,
            statusCode: http_status_codes_1.StatusCodes.OK,
            message: "নির্দিষ্ট অর্ডারের বিবরণী সফলভাবে আনা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
});
const updateOrder = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const updatedData = req.body;
        const result = yield order_service_1.OrderService.updateOrderInDB(id, updatedData);
        if (!result) {
            res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({
                success: false,
                statusCode: http_status_codes_1.StatusCodes.NOT_FOUND,
                message: "আপডেট করার জন্য অর্ডারটি পাওয়া যায়নি",
            });
            return;
        }
        res.status(http_status_codes_1.StatusCodes.OK).json({
            success: true,
            statusCode: http_status_codes_1.StatusCodes.OK,
            message: "অর্ডারটি সফলভাবে আপডেট করা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
});
const deleteOrder = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { id } = req.params;
        const result = yield order_service_1.OrderService.deleteOrderFromDB(id);
        if (!result) {
            res.status(http_status_codes_1.StatusCodes.NOT_FOUND).json({
                success: false,
                statusCode: http_status_codes_1.StatusCodes.NOT_FOUND,
                message: "ডিলিট করার জন্য অর্ডারটি পাওয়া যায়নি",
            });
            return;
        }
        res.status(http_status_codes_1.StatusCodes.OK).json({
            success: true,
            statusCode: http_status_codes_1.StatusCodes.OK,
            message: "অর্ডারটি সফলভাবে ডিলিট করা হয়েছে",
            data: result,
        });
    }
    catch (error) {
        next(error);
    }
});
exports.OrderController = {
    createOrder,
    getAllOrders,
    getSingleOrder,
    updateOrder,
    deleteOrder,
};
