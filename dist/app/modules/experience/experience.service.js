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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExperienceService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const experience_model_1 = require("./experience.model");
const getAll = () => __awaiter(void 0, void 0, void 0, function* () { return experience_model_1.Experience.find().sort({ order: 1, createdAt: 1 }); });
const createOne = (payload) => __awaiter(void 0, void 0, void 0, function* () { return experience_model_1.Experience.create(payload); });
const updateOne = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const doc = yield experience_model_1.Experience.findByIdAndUpdate(id, payload, { new: true });
    if (!doc) {
        throw Object.assign(new Error("Experience not found"), {
            statusCode: http_status_1.default.NOT_FOUND,
        });
    }
    return doc;
});
const deleteOne = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const doc = yield experience_model_1.Experience.findByIdAndDelete(id);
    if (!doc) {
        throw Object.assign(new Error("Experience not found"), {
            statusCode: http_status_1.default.NOT_FOUND,
        });
    }
    return doc;
});
exports.ExperienceService = { getAll, createOne, updateOne, deleteOne };
