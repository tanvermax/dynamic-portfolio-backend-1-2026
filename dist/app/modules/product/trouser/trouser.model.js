"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Trouser = void 0;
const mongoose_1 = require("mongoose");
const SizeChartRowSchema = new mongoose_1.Schema({
    size: { type: String, required: true },
    waist: { type: String, required: true },
    halfThigh: { type: String, required: true },
    length: { type: String, required: true },
}, { _id: false });
const TrouserSchema = new mongoose_1.Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true },
    price: { type: Number, required: true },
    oldPrice: { type: Number },
    description: { type: String },
    detailsDescription: { type: String },
    category: { type: String, default: "Trouser" },
    selectedSizes: [{ type: String, required: true }],
    sizeChartMode: { type: String, enum: ["table", "image"], default: "table" },
    sizeChartData: [SizeChartRowSchema],
    sizeChartImage: { type: String },
    productImages: [{ type: String }],
    isActive: { type: Boolean, default: true },
}, {
    timestamps: true,
});
exports.Trouser = (0, mongoose_1.model)("Trouser", TrouserSchema);
