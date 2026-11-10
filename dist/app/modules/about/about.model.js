"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.About = void 0;
const mongoose_1 = require("mongoose");
const aboutSchema = new mongoose_1.Schema({
    bio1: { type: String, default: "" },
    bio2: { type: String, default: "" },
    bio3: { type: String, default: "" },
    image: { type: String, default: "" },
    degree: { type: String, default: "" },
    institution: { type: String, default: "" },
    location: { type: String, default: "" },
    email: { type: String, default: "" },
    focusAreas: { type: String, default: "" },
}, { timestamps: true, versionKey: false });
exports.About = mongoose_1.models.About || (0, mongoose_1.model)("About", aboutSchema);
