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
exports.TrouserController = void 0;
const trouser_service_1 = require("./trouser.service");
const catchAsync_1 = require("../../../utils/catchAsync");
const sendresponse_1 = require("../../../utils/sendresponse");
const createTrouser = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const files = req.files;
    const productImages = (files === null || files === void 0 ? void 0 : files.productImages)
        ? files.productImages.map((file) => file.path)
        : [];
    const sizeChartImage = ((_b = (_a = files === null || files === void 0 ? void 0 : files.sizeChartImage) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.path) || undefined;
    // ✅ ডেটা পার্সিং ঠিক করুন
    let bodyData;
    if (typeof req.body.data === "string") {
        bodyData = JSON.parse(req.body.data);
    }
    else {
        bodyData = req.body.data || req.body;
    }
    // ✅ ক্যাটাগরি চেক করুন
    console.log("📦 Received category:", bodyData.category); // ডিবাগ করুন
    const payload = Object.assign(Object.assign({}, bodyData), { productImages,
        sizeChartImage });
    const trouser = yield trouser_service_1.trouserService.createTrouser(payload);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 201,
        message: "Trouser created successfully",
        success: true,
        data: trouser,
    });
}));
const getAllTrousers = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield trouser_service_1.trouserService.getAllTrousers(req.query);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 200,
        message: "Trousers retrieved successfully",
        success: true,
        data: result.data,
        meta: result.meta,
    });
}));
// ✅ নতুন: ক্যাটাগরি ভিত্তিক প্রোডাক্ট আনা
const getTrousersByCategory = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const { category } = req.params;
    const trousers = yield trouser_service_1.trouserService.getTrousersByCategory(category);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 200,
        message: `Trousers for category "${category}" retrieved successfully`,
        success: true,
        data: trousers,
    });
}));
// ✅ নতুন: সব ক্যাটাগরির তালিকা
const getAllCategories = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const categories = yield trouser_service_1.trouserService.getAllCategories();
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 200,
        message: "Categories retrieved successfully",
        success: true,
        data: categories,
    });
}));
// ID দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserDetails = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const trouser = yield trouser_service_1.trouserService.getTrouserDetails(req.params.id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 200,
        message: "Trouser details retrieved successfully",
        success: true,
        data: trouser,
    });
}));
// ✅ Slug দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserBySlug = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    const trouser = yield trouser_service_1.trouserService.getTrouserBySlug(req.params.slug);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 200,
        message: "Trouser details retrieved successfully",
        success: true,
        data: trouser,
    });
}));
const updateTrouser = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b;
    const files = req.files;
    const productImages = (files === null || files === void 0 ? void 0 : files.productImages)
        ? files.productImages.map((file) => file.path)
        : undefined;
    const sizeChartImage = ((_b = (_a = files === null || files === void 0 ? void 0 : files.sizeChartImage) === null || _a === void 0 ? void 0 : _a[0]) === null || _b === void 0 ? void 0 : _b.path) || undefined;
    const bodyData = typeof req.body.data === "string" ? JSON.parse(req.body.data) : req.body;
    const payload = Object.assign(Object.assign(Object.assign({}, bodyData), (productImages && { productImages })), (sizeChartImage && { sizeChartImage }));
    const updatedTrouser = yield trouser_service_1.trouserService.updateTrouser(req.params.id, payload);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 200,
        message: "Trouser updated successfully",
        success: true,
        data: updatedTrouser,
    });
}));
const deleteTrouser = (0, catchAsync_1.catchAsync)((req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    yield trouser_service_1.trouserService.deleteTrouser(req.params.id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: 200,
        message: "Trouser deleted successfully",
        success: true,
        data: null,
    });
}));
exports.TrouserController = {
    createTrouser,
    getAllTrousers,
    getTrousersByCategory, // ✅ নতুন
    getAllCategories, // ✅ নতুন
    getTrouserDetails,
    getTrouserBySlug,
    updateTrouser,
    deleteTrouser,
};
