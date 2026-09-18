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
exports.rfqController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendresponse_1 = require("../../utils/sendresponse");
const rfq_service_1 = require("./rfq.service");
// 📝 Create RFQ (User)
const createRFQ = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield rfq_service_1.rfqService.createRFQ(req.body);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.CREATED,
        success: true,
        message: "RFQ submitted successfully",
        data: result,
    });
}));
// 📋 Get all RFQs (Admin)
const getAllRFQs = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield rfq_service_1.rfqService.getAllRFQs(req.query);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "RFQs retrieved successfully",
        data: result,
    });
}));
// 👤 Get user's RFQs (User)
const getUserRFQs = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { email } = req.query;
    if (!email) {
        return (0, sendresponse_1.sendResponse)(res, {
            statusCode: http_status_codes_1.default.BAD_REQUEST,
            success: false,
            message: "Email is required",
            data: null,
        });
    }
    const result = yield rfq_service_1.rfqService.getUserRFQs(email);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "User RFQs retrieved successfully",
        data: result,
    });
}));
// 🔍 Get single RFQ
const getRFQById = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield rfq_service_1.rfqService.getRFQById(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "RFQ retrieved successfully",
        data: result,
    });
}));
// 📊 Get RFQ stats (Admin Dashboard)
const getRFQStats = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield rfq_service_1.rfqService.getRFQStats();
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "RFQ stats retrieved successfully",
        data: result,
    });
}));
// ✅ Update RFQ status (Admin)
const updateRFQStatus = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    console.log("🔍 ========== UPDATE RFQ STATUS ==========");
    console.log("🔍 Method:", req.method);
    console.log("🔍 URL:", req.originalUrl);
    console.log("🔍 Content-Type:", req.headers["content-type"]);
    console.log("🔍 Body:", req.body);
    console.log("🔍 Body Type:", typeof req.body);
    console.log("🔍 Params:", req.params);
    console.log("🔍 ========================================");
    const result = yield rfq_service_1.rfqService.updateRFQStatus(id, req.body);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "RFQ status updated successfully",
        data: result,
    });
}));
// 🔗 Link Quotation to RFQ
const linkQuotationToRFQ = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield rfq_service_1.rfqService.linkQuotationToRFQ(id, req.body);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Quotation linked to RFQ successfully",
        data: result,
    });
}));
// 🗑️ Delete RFQ (Admin)
const deleteRFQ = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield rfq_service_1.rfqService.deleteRFQ(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "RFQ deleted successfully",
        data: result,
    });
}));
const getRFQAnalytics = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { dateRange = "last30days" } = req.query;
    const result = yield rfq_service_1.rfqService.getRFQAnalytics(dateRange);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "RFQ analytics retrieved successfully",
        data: result,
    });
}));
exports.rfqController = {
    createRFQ,
    getRFQAnalytics,
    getAllRFQs,
    getUserRFQs,
    getRFQById,
    getRFQStats,
    updateRFQStatus,
    linkQuotationToRFQ,
    deleteRFQ,
};
