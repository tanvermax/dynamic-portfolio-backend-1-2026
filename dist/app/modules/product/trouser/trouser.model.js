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
exports.Trouser = void 0;
// trouser.model.ts
const mongoose_1 = require("mongoose");
const SizeChartRowSchema = new mongoose_1.Schema({
    size: { type: String, required: true },
    waist: { type: String, required: true },
    halfThigh: { type: String, required: true },
    length: { type: String, required: true },
}, { _id: false });
const TrouserSchema = new mongoose_1.Schema({
    name: { type: String, required: true, trim: true },
    slug: { type: String, unique: true, index: true }, // ✅ index যোগ করুন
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
// ✅ Pre-save middleware for auto-slug generation (যদি slug না থাকে)
TrouserSchema.pre('save', function (next) {
    return __awaiter(this, void 0, void 0, function* () {
        if (this.isModified('name') && !this.slug) {
            const baseSlug = this.name
                .toLowerCase()
                .replace(/[^a-z0-9\s-]/g, '')
                .replace(/\s+/g, '-')
                .replace(/-+/g, '-')
                .trim();
            let slug = `${baseSlug}-trouser`;
            let counter = 0;
            // @ts-ignore
            while (yield this.constructor.exists({ slug, _id: { $ne: this._id } })) {
                slug = `${baseSlug}-trouser-${counter}`;
                counter++;
            }
            this.slug = slug;
        }
        next();
    });
});
exports.Trouser = (0, mongoose_1.model)("Trouser", TrouserSchema);
