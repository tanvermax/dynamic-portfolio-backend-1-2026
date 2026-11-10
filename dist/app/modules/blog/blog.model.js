"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Blog = void 0;
const mongoose_1 = require("mongoose");
const blogSchema = new mongoose_1.Schema({
    title: { type: String, required: true },
    description: { type: String, default: "" },
    date: { type: String, default: "" },
    category: { type: String, default: "" },
    author: { type: String, default: "" },
    link: { type: String, default: "" },
    order: { type: Number, default: 0 },
}, { timestamps: true, versionKey: false });
exports.Blog = mongoose_1.models.Blog || (0, mongoose_1.model)("Blog", blogSchema);
