"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Contact = void 0;
const mongoose_1 = require("mongoose");
const contactSchema = new mongoose_1.Schema({
    email: { type: String, default: "" },
    location: { type: String, default: "" },
    timezone: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    headerSubtitle: { type: String, default: "" },
}, { timestamps: true, versionKey: false });
exports.Contact = mongoose_1.models.Contact || (0, mongoose_1.model)("Contact", contactSchema);
