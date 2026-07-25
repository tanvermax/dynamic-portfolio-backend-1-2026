"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Offer = void 0;
const mongoose_1 = require("mongoose");
const OfferProductSchema = new mongoose_1.Schema({
    productId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Trouser", required: true },
    name: { type: String, required: true },
    slug: { type: String, required: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    image: { type: String, required: true },
    color: { type: String, default: "Default" },
    selectedSizes: [{ type: String }],
    quantity: { type: Number, default: 1 },
}, { _id: false });
const OfferSchema = new mongoose_1.Schema({
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, trim: true },
    products: [OfferProductSchema],
    discountType: {
        type: String,
        enum: ["percentage", "fixed"],
        default: "fixed",
    },
    discountValue: { type: Number, required: true, min: 0 },
    freeShipping: { type: Boolean, default: false },
    minQuantity: { type: Number, default: 2, min: 1 },
    maxQuantity: { type: Number, default: 7, min: 1 },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
}, {
    timestamps: true,
});
// ✅ ইন্ডেক্স
OfferSchema.index({ slug: 1 });
OfferSchema.index({ isActive: 1 });
OfferSchema.index({ startDate: 1, endDate: 1 });
exports.Offer = (0, mongoose_1.model)("Offer", OfferSchema);
