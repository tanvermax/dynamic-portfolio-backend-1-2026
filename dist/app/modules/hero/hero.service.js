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
exports.HeroService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const hero_model_1 = require("./hero.model");
const getHero = () => __awaiter(void 0, void 0, void 0, function* () {
    let hero = yield hero_model_1.Hero.findOne();
    if (!hero)
        hero = yield hero_model_1.Hero.create({});
    return hero;
});
const updateHero = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    let hero = yield hero_model_1.Hero.findOne();
    if (!hero) {
        hero = yield hero_model_1.Hero.create(payload);
    }
    else {
        Object.assign(hero, payload);
        yield hero.save();
    }
    return hero;
});
// ✅ নতুন — Hero delete (সব field empty করে দেয়)
const deleteHero = () => __awaiter(void 0, void 0, void 0, function* () {
    const hero = yield hero_model_1.Hero.findOne();
    if (!hero) {
        throw Object.assign(new Error("Hero not found"), {
            statusCode: http_status_1.default.NOT_FOUND,
        });
    }
    // সব field empty করে দাও (doc থাকবে, data মুছে যাবে)
    hero.greeting = "";
    hero.name = "";
    hero.title = "";
    hero.description = "";
    hero.cvLink = "";
    hero.github = "";
    hero.linkedin = "";
    hero.image = "";
    yield hero.save();
    return hero;
});
exports.HeroService = { getHero, updateHero, deleteHero };
