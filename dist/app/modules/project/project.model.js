"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Project = void 0;
const mongoose_1 = require("mongoose");
const projectSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    image: { type: String, default: "" },
    techStack: { type: String, default: "" },
    description: { type: String, default: "" },
    liveLink: { type: String, default: "" },
    github: { type: String, default: "" },
    challenges: { type: String, default: "" },
    improvements: { type: String, default: "" },
    order: { type: Number, default: 0 },
}, { timestamps: true, versionKey: false });
exports.Project = mongoose_1.models.Project || (0, mongoose_1.model)("Project", projectSchema);
