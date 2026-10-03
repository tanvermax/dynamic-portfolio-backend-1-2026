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
exports.productController = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const catchAsync_1 = require("../../utils/catchAsync");
const sendresponse_1 = require("../../utils/sendresponse");
const product_service_1 = require("./product.service");
// 📝 Create Product
const createProduct = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    // 🔥 multer-storage-cloudinary automatically upload করে
    // প্রতিটি file.path এ Cloudinary URL আছে
    const files = req.files;
    const imageUrls = files ? files.map((file) => file.path) : [];
    // 🔥 Frontend থেকে existingImages (edit mode এ)
    let existingImages = [];
    if (req.body.existingImages) {
        try {
            existingImages = JSON.parse(req.body.existingImages);
        }
        catch (_a) {
            existingImages = [];
        }
    }
    // 🔥 Payload
    const payload = Object.assign(Object.assign({}, req.body), { images: [...existingImages, ...imageUrls] });
    console.log("payload", payload);
    const result = yield product_service_1.productService.createProduct(payload);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.CREATED,
        success: true,
        message: "Product created successfully",
        data: result,
    });
}));
// 📋 Get All Products
const getAllProducts = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield product_service_1.productService.getAllProducts(req.query);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Products fetched successfully",
        meta: result.meta,
        data: result.data,
    });
}));
// 🔍 Get Single Product
const getSingleProduct = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { identifier } = req.params;
    const isMongoId = /^[0-9a-fA-F]{24}$/.test(identifier);
    const result = isMongoId
        ? yield product_service_1.productService.getSingleProductById(identifier)
        : yield product_service_1.productService.getSingleProductBySlug(identifier);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Product details retrieved successfully",
        data: result,
    });
}));
// src/modules/product/product.controller.ts
const updateProduct = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const files = req.files;
    const newImageUrls = files ? files.map((file) => file.path) : [];
    // 🔥 DB থেকে পুরনো product আনুন
    const existingProduct = yield product_service_1.productService.getSingleProductById(id);
    if (!existingProduct) {
        return (0, sendresponse_1.sendResponse)(res, {
            statusCode: http_status_codes_1.default.NOT_FOUND,
            success: false,
            message: "Product not found",
            data: null,
        });
    }
    // 🔥 existingImages parse করুন
    let existingImages = [];
    if (req.body.existingImages) {
        try {
            const parsed = JSON.parse(req.body.existingImages);
            existingImages = Array.isArray(parsed) ? parsed : [];
            console.log("✅ existingImages from frontend:", existingImages);
        }
        catch (e) {
            console.error("❌ Failed to parse existingImages:", e);
            existingImages = existingProduct.images || [];
        }
    }
    else {
        // 🔥 🔥 KEY FIX: না আসলে DB থেকে আনুন
        existingImages = existingProduct.images || [];
        console.log("⚠️ existingImages missing — using DB images:", existingImages);
    }
    // 🔥 Final images
    const finalImages = [...existingImages, ...newImageUrls];
    const payload = Object.assign(Object.assign({}, req.body), { images: finalImages });
    // 🔥 existingImages cleanup
    delete payload.existingImages;
    const result = yield product_service_1.productService.updateProduct(id, payload);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Product updated successfully",
        data: result,
    });
}));
// 🗑️ Delete Product
const deleteProduct = (0, catchAsync_1.catchAsync)((req, res) => __awaiter(void 0, void 0, void 0, function* () {
    const { id } = req.params;
    const result = yield product_service_1.productService.deleteProduct(id);
    (0, sendresponse_1.sendResponse)(res, {
        statusCode: http_status_codes_1.default.OK,
        success: true,
        message: "Product deleted successfully",
        data: result,
    });
}));
exports.productController = {
    createProduct,
    getAllProducts,
    getSingleProduct,
    updateProduct,
    deleteProduct,
};
