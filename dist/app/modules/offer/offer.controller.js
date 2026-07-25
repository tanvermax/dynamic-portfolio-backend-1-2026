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
exports.OfferController = void 0;
const offer_service_1 = require("./offer.service");
const catchAsync_1 = require("../../utils/catchAsync");
const sendresponse_1 = require("../../utils/sendresponse");
const http_status_1 = __importDefault(require("http-status"));
const http_status_codes_1 = require("http-status-codes");
// ✅ অফার তৈরি
const createOffer = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const offer = yield offer_service_1.OfferService.createOffer(req.body);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.CREATED,
        success: true,
        message: "অফার সফলভাবে তৈরি হয়েছে",
        data: offer,
    });
}));
// ✅ সব অফার
const getAllOffers = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield offer_service_1.OfferService.getAllOffers(req.query);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "অফার সমূহ সফলভাবে আনা হয়েছে",
        data: result.data,
        meta: result.meta,
    });
}));
const getOfferBySlug = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { slug } = req.params;
    console.log("📡 Received slug:", slug); // ডিবাগ
    // ✅ স্লাগ ভ্যালিডেশন
    if (!slug || slug === "undefined") {
        return (0, sendresponse_1.sendResponse)(res, {
            statusCode: http_status_codes_1.StatusCodes.BAD_REQUEST,
            success: false,
            message: "স্লাগ প্রয়োজন",
            data: null,
        });
    }
    const offer = yield offer_service_1.OfferService.getOfferBySlug(slug);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.StatusCodes.OK,
        success: true,
        message: "অফার সফলভাবে আনা হয়েছে",
        data: offer,
    });
}));
// ✅ আইডি দিয়ে অফার
const getOfferById = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const offer = yield offer_service_1.OfferService.getOfferById(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "অফার সফলভাবে আনা হয়েছে",
        data: offer,
    });
}));
// ✅ অফার আপডেট
const updateOffer = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const offer = yield offer_service_1.OfferService.updateOffer(id, req.body);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "অফার সফলভাবে আপডেট করা হয়েছে",
        data: offer,
    });
}));
// ✅ অফার ডিলিট
const deleteOffer = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    yield offer_service_1.OfferService.deleteOffer(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_1.default.OK,
        success: true,
        message: "অফার সফলভাবে ডিলিট করা হয়েছে",
        data: null,
    });
}));
exports.OfferController = {
    createOffer,
    getAllOffers,
    getOfferBySlug,
    getOfferById,
    updateOffer,
    deleteOffer,
};
