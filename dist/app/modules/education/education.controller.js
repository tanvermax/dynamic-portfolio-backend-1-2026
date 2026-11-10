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
exports.EducationController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const education_service_1 = require("./education.service");
const getAll = (_req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        res.status(http_status_1.default.OK).json({
            success: true,
            data: yield education_service_1.EducationService.getAll(),
        });
    }
    catch (err) {
        next(err);
    }
});
const create = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield education_service_1.EducationService.createOne(req.body);
        res.status(http_status_1.default.CREATED).json({ success: true, data });
    }
    catch (err) {
        next(err);
    }
});
const update = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield education_service_1.EducationService.updateOne(req.params.id, req.body);
        res.status(http_status_1.default.OK).json({ success: true, data });
    }
    catch (err) {
        next(err);
    }
});
const remove = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield education_service_1.EducationService.deleteOne(req.params.id);
        res.status(http_status_1.default.OK).json({ success: true, message: "Deleted" });
    }
    catch (err) {
        next(err);
    }
});
exports.EducationController = { getAll, create, update, remove };
