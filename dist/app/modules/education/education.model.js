"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Education = void 0;
const mongoose_1 = require("mongoose");
const educationSchema = new mongoose_1.Schema({
    degree: { type: String, required: true },
    institution: { type: String, required: true },
    status: { type: String, default: "" },
    detail: { type: String, default: "" },
    order: { type: Number, default: 0 },
}, { timestamps: true, versionKey: false });
exports.Education = mongoose_1.models.Education || (0, mongoose_1.model)("Education", educationSchema);
