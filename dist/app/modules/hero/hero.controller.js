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
exports.HeroController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const hero_service_1 = require("./hero.service");
const getHero = (_req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield hero_service_1.HeroService.getHero();
        res.status(http_status_1.default.OK).json({ success: true, data });
    }
    catch (err) {
        next(err);
    }
});
const updateHero = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const data = yield hero_service_1.HeroService.updateHero(req.body);
        res.status(http_status_1.default.OK).json({ success: true, data });
    }
    catch (err) {
        next(err);
    }
});
// ✅ নতুন
const deleteHero = (_req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        yield hero_service_1.HeroService.deleteHero();
        res.status(http_status_1.default.OK).json({
            success: true,
            message: "Hero content deleted successfully",
        });
    }
    catch (err) {
        next(err);
    }
});
exports.HeroController = { getHero, updateHero, deleteHero };
