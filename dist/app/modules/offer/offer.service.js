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
exports.OfferService = void 0;
const offer_model_1 = require("./offer.model");
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const http_status_codes_1 = require("http-status-codes");
// ✅ অফার তৈরি
const createOffer = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    // ✅ স্লাগ চেক
    const existingOffer = yield offer_model_1.Offer.findOne({ slug: payload.slug });
    if (existingOffer) {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.CONFLICT, "এই স্লাগে ইতিমধ্যে অফার আছে");
    }
    // ✅ ডেটা ভ্যালিডেশন
    if (payload.products.length < 2) {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "কমপক্ষে ২টি প্রোডাক্ট প্রয়োজন");
    }
    if (new Date(payload.startDate) > new Date(payload.endDate)) {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "শুরুর তারিখ শেষের তারিখের আগে হতে হবে");
    }
    const offer = yield offer_model_1.Offer.create(payload);
    return offer;
});
// ✅ সব অফার
const getAllOffers = (...args_1) => __awaiter(void 0, [...args_1], void 0, function* (query = {}) {
    const { isActive, page, limit } = query;
    const filter = {};
    if (isActive) {
        filter.isActive = isActive === "true";
    }
    const pageNum = parseInt(page) || 1;
    const limitNum = parseInt(limit) || 20;
    const skip = (pageNum - 1) * limitNum;
    const offers = yield offer_model_1.Offer.find(filter)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum);
    const total = yield offer_model_1.Offer.countDocuments(filter);
    return {
        data: offers,
        meta: {
            total,
            page: pageNum,
            limit: limitNum,
            totalPages: Math.ceil(total / limitNum),
        },
    };
});
// ✅ স্লাগ দিয়ে অফার
const getOfferBySlug = (slug) => __awaiter(void 0, void 0, void 0, function* () {
    // ✅ স্লাগ ভ্যালিডেশন
    if (!slug || slug === "undefined") {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "স্লাগ প্রয়োজন");
    }
    const offer = yield offer_model_1.Offer.findOne({ slug, isActive: true });
    if (!offer) {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
    }
    // ✅ অফার এক্সপায়ার চেক
    if (new Date() > new Date(offer.endDate)) {
        offer.isActive = false;
        yield offer.save();
        throw new AppError_1.default(http_status_codes_1.StatusCodes.GONE, "অফারটির মেয়াদ শেষ হয়ে গেছে");
    }
    return offer;
});
// ✅ আইডি দিয়ে অফার
const getOfferById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const offer = yield offer_model_1.Offer.findById(id);
    if (!offer) {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
    }
    return offer;
});
// ✅ অফার আপডেট
const updateOffer = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const offer = yield offer_model_1.Offer.findById(id);
    if (!offer) {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
    }
    // ✅ স্লাগ ডুপ্লিকেট চেক
    if (payload.slug) {
        const existingOffer = yield offer_model_1.Offer.findOne({
            slug: payload.slug,
            _id: { $ne: id },
        });
        if (existingOffer) {
            throw new AppError_1.default(http_status_codes_1.StatusCodes.CONFLICT, "এই স্লাগে ইতিমধ্যে অফার আছে");
        }
    }
    // ✅ ডেটা ভ্যালিডেশন
    if (payload.startDate && payload.endDate) {
        if (new Date(payload.startDate) > new Date(payload.endDate)) {
            throw new AppError_1.default(http_status_codes_1.StatusCodes.BAD_REQUEST, "শুরুর তারিখ শেষের তারিখের আগে হতে হবে");
        }
    }
    const updatedOffer = yield offer_model_1.Offer.findByIdAndUpdate(id, payload, {
        new: true,
        runValidators: true,
    });
    return updatedOffer;
});
// ✅ অফার ডিলিট
const deleteOffer = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const offer = yield offer_model_1.Offer.findById(id);
    if (!offer) {
        throw new AppError_1.default(http_status_codes_1.StatusCodes.NOT_FOUND, "অফারটি পাওয়া যায়নি");
    }
    yield offer_model_1.Offer.findByIdAndDelete(id);
    return offer;
});
// ✅ অ্যাক্টিভ অফার চেক (ব্যাচ প্রসেসিং)
const checkExpiredOffers = () => __awaiter(void 0, void 0, void 0, function* () {
    const now = new Date();
    yield offer_model_1.Offer.updateMany({ endDate: { $lt: now }, isActive: true }, { isActive: false });
});
exports.OfferService = {
    createOffer,
    getAllOffers,
    getOfferBySlug,
    getOfferById,
    updateOffer,
    deleteOffer,
    checkExpiredOffers,
};
