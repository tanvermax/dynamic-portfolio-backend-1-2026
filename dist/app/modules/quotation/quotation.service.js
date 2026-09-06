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
exports.quotationService = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const AppError_1 = __importDefault(require("../../errorHelper/AppError"));
const quotation_model_1 = require("./quotation.model");
const requestQuotation = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield quotation_model_1.Quotation.create(payload);
    return result;
});
const getAllQuotations = () => __awaiter(void 0, void 0, void 0, function* () {
    const result = yield quotation_model_1.Quotation.find().sort({ createdAt: -1 });
    return result;
});
const respondToQuotation = (id, payload) => __awaiter(void 0, void 0, void 0, function* () {
    const quotation = yield quotation_model_1.Quotation.findById(id);
    if (!quotation) {
        throw new AppError_1.default(http_status_codes_1.default.NOT_FOUND, "Quotation request not found");
    }
    quotation.offeredPrice = payload.offeredPrice;
    quotation.status = payload.status;
    if (payload.adminNote)
        quotation.adminNote = payload.adminNote;
    yield quotation.save();
    return quotation;
});
exports.quotationService = {
    requestQuotation,
    getAllQuotations,
    respondToQuotation,
};
