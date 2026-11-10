"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Hero = void 0;
const mongoose_1 = require("mongoose");
const heroSchema = new mongoose_1.Schema({
    greeting: { type: String, default: "" },
    name: { type: String, default: "" },
    title: { type: String, default: "" },
    description: { type: String, default: "" },
    cvLink: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    image: { type: String, default: "" },
}, { timestamps: true, versionKey: false });
exports.Hero = mongoose_1.models.Hero || (0, mongoose_1.model)("Hero", heroSchema);
