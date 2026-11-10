"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Experience = void 0;
const mongoose_1 = require("mongoose");
const experienceSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    company: { type: String, default: "" },
    duration: { type: String, default: "" },
    bullets: { type: [String], default: [] },
    order: { type: Number, default: 0 },
}, { timestamps: true, versionKey: false });
exports.Experience = mongoose_1.models.Experience || (0, mongoose_1.model)("Experience", experienceSchema);
