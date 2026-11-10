"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Skill = void 0;
const mongoose_1 = require("mongoose");
const skillSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    category: { type: String, default: "" },
    icon: { type: String, default: "react" },
    order: { type: Number, default: 0 },
}, { timestamps: true, versionKey: false });
exports.Skill = mongoose_1.models.Skill || (0, mongoose_1.model)("Skill", skillSchema);
