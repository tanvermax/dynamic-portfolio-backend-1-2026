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
exports.shipmentController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendresponse_1 = require("../../utils/sendresponse");
const shipment_service_1 = require("./shipment.service");
// 📝 Create (Admin)
const createShipment = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const user = req.user;
    const result = yield shipment_service_1.shipmentService.createShipment(req.body, user === null || user === void 0 ? void 0 : user.userId, user === null || user === void 0 ? void 0 : user.name);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.CREATED,
        success: true,
        message: "Shipment created successfully",
        data: result,
    });
}));
// 📋 Get all (Admin)
const getAllShipments = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield shipment_service_1.shipmentService.getAllShipments(req.query);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipments retrieved successfully",
        meta: result.meta,
        data: result.data,
    });
}));
// 🔍 Get by tracking (Public + User)
const getByTrackingId = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { trackingId } = req.params;
    const result = yield shipment_service_1.shipmentService.getByTrackingId(trackingId);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipment retrieved successfully",
        data: result,
    });
}));
// 🔍 Get by ID (Admin)
const getById = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield shipment_service_1.shipmentService.getById(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipment retrieved successfully",
        data: result,
    });
}));
// 🔄 Update status (Admin)
const updateShipmentStatus = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = req.user;
    const result = yield shipment_service_1.shipmentService.updateShipmentStatus(id, req.body, user === null || user === void 0 ? void 0 : user.userId, user === null || user === void 0 ? void 0 : user.name);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipment status updated successfully",
        data: result,
    });
}));
// ✏️ Update (Admin)
const updateShipment = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const user = req.user;
    const result = yield shipment_service_1.shipmentService.updateShipment(id, req.body, user === null || user === void 0 ? void 0 : user.userId);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipment updated successfully",
        data: result,
    });
}));
// 🗑️ Delete (Admin)
const deleteShipment = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    yield shipment_service_1.shipmentService.deleteShipment(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipment deleted successfully",
        data: null,
    });
}));
// 📊 Stats (Admin)
const getShipmentStats = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield shipment_service_1.shipmentService.getShipmentStats();
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Shipment stats retrieved successfully",
        data: result,
    });
}));
exports.shipmentController = {
    createShipment,
    getAllShipments,
    getByTrackingId,
    getById,
    updateShipmentStatus,
    updateShipment,
    deleteShipment,
    getShipmentStats,
};
