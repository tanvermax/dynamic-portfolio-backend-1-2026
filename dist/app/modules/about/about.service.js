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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AboutService = void 0;
const about_model_1 = require("./about.model");
const getAbout = () => __awaiter(void 0, void 0, void 0, function* () {
    let about = yield about_model_1.About.findOne();
    if (!about)
        about = yield about_model_1.About.create({});
    return about;
});
const updateAbout = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    let about = yield about_model_1.About.findOne();
    if (!about) {
        about = yield about_model_1.About.create(payload);
    }
    else {
        Object.assign(about, payload);
        yield about.save();
    }
    return about;
});
exports.AboutService = { getAbout, updateAbout };
