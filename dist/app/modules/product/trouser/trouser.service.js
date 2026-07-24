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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.trouserService = void 0;
// trouser.service.ts
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const trouser_model_1 = require("./trouser.model");
const AppError_1 = __importDefault(require("../../../errorHelper/AppError"));
const cloudinary_config_1 = require("../../../config/cloudinary.config");
const createTrouser = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    // ✅ ক্যাটাগরি চেক করুন
    console.log("📦 Service received category:", payload.category);
    // ✅ Slug Generate
    const baseSlug = payload.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
    let counter = 0;
    let slug = `${baseSlug}-${payload.category.toLowerCase() || "trouser"}`; // ✅ ক্যাটাগরি অনুযায়ী স্লাগ
    while (yield trouser_model_1.Trouser.exists({ slug })) {
        slug = `${baseSlug}-${payload.category.toLowerCase() || "trouser"}-${counter++}`;
    }
    payload.slug = slug;
    // ✅ ক্যাটাগরি ফিল্ডটি আছে কিনা চেক করুন
    if (!payload.category) {
        payload.category = "Trouser"; // যদি না থাকে ডিফল্ট সেট করুন
    }
    const trouser = yield trouser_model_1.Trouser.create(payload);
    return trouser;
});
const getAllTrousers = (query) => __awaiter(void 0, void 0, void 0, function* () {
    const { page, limit, search, category } = query, filterQuery = __rest(query, ["page", "limit", "search", "category"]); // ✅ category যোগ করুন
    const filter = {};
    // ✅ Category Filter (এখন category অনুযায়ী ফিল্টার করবে)
    if (category) {
        filter.category = category;
    }
    if (search) {
        filter.$or = [
            { name: { $regex: search, $options: "i" } },
            { category: { $regex: search, $options: "i" } },
        ];
    }
    if (filterQuery.isActive) {
        filter.isActive = filterQuery.isActive === "true";
    }
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 10;
    const skip = (pageNum - 1) * limitNum;
    const trousers = yield trouser_model_1.Trouser.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum);
    const total = yield trouser_model_1.Trouser.countDocuments(filter);
    return {
        data: trousers,
        meta: {
            total,
            page: pageNum,
            limit: limitNum,
            totalPages: Math.ceil(total / limitNum),
        },
    };
});
// ✅ নতুন: ক্যাটাগরি ভিত্তিক সব প্রোডাক্ট আনা
const getTrousersByCategory = (category) => __awaiter(void 0, void 0, void 0, function* () {
    const trousers = yield trouser_model_1.Trouser.find({
        category: { $regex: new RegExp(`^${category}$`, 'i') }, // ✅ case-insensitive
        isActive: true
    }).sort({ createdAt: -1 });
    return trousers;
});
// ✅ নতুন: সব ক্যাটাগরির তালিকা
const getAllCategories = () => __awaiter(void 0, void 0, void 0, function* () {
    const categories = yield trouser_model_1.Trouser.distinct('category');
    return categories;
});
// ✅ ID দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserDetails = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const trouser = yield trouser_model_1.Trouser.findById(id);
    if (!trouser) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Trouser not found!");
    }
    return trouser;
});
// ✅ NEW: Slug দিয়ে প্রোডাক্ট খুঁজুন
const getTrouserBySlug = (slug) => __awaiter(void 0, void 0, void 0, function* () {
    const trouser = yield trouser_model_1.Trouser.findOne({ slug, isActive: true });
    if (!trouser) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Trouser not found with this slug!");
    }
    return trouser;
});
const updateTrouser = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const isTrouserExist = yield trouser_model_1.Trouser.findById(id);
    if (!isTrouserExist) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Trouser not found!");
    }
    // Update slug if name changes
    if (payload.name) {
        const baseSlug = payload.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
        let counter = 0;
        let slug = `${baseSlug}-trouser`;
        while (yield trouser_model_1.Trouser.exists({ slug, _id: { $ne: id } })) {
            slug = `${baseSlug}-trouser-${counter++}`;
        }
        payload.slug = slug;
    }
    const updatedTrouser = yield trouser_model_1.Trouser.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
    return updatedTrouser;
});
const deleteTrouser = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const trouser = yield trouser_model_1.Trouser.findById(id);
    if (!trouser) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Trouser not found!");
    }
    // Delete images from Cloudinary if needed
    if (trouser.productImages && trouser.productImages.length > 0) {
        for (const imgUrl of trouser.productImages) {
            yield (0, cloudinary_config_1.deleteImageForCloudinary)(imgUrl);
        }
    }
    if (trouser.sizeChartImage) {
        yield (0, cloudinary_config_1.deleteImageForCloudinary)(trouser.sizeChartImage);
    }
    yield trouser_model_1.Trouser.findByIdAndDelete(id);
    return null;
});
exports.trouserService = {
    createTrouser,
    getAllTrousers,
    getTrousersByCategory, // ✅ নতুন
    getAllCategories, // ✅ নতুন
    getTrouserDetails,
    getTrouserBySlug,
    updateTrouser,
    deleteTrouser,
};
