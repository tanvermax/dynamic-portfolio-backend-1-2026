"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Category = void 0;
// src/modules/category/category.model.ts
const mongoose_1 = require("mongoose");
const categorySchema = new mongoose_1.Schema({
    name: {
        type: String,
        required: [true, "Category name is required"],
        trim: true,
        unique: true,
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true,
    },
    description: {
        type: String,
        trim: true,
    },
    image: {
        type: String,
        default: null,
    },
    icon: {
        type: String,
        default: null,
    },
    order: {
        type: Number,
        default: 0,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
}, {
    timestamps: true,
});
// 🔥 Auto-generate slug from name
categorySchema.pre("validate", function (next) {
    if (this.name && !this.slug) {
        this.slug = this.name
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-+|-+$/g, "");
    }
    next();
});
// 🔥 Index for faster query
categorySchema.index({ isActive: 1, order: 1 });
exports.Category = (0, mongoose_1.model)("Category", categorySchema);
