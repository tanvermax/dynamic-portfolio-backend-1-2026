"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.HeroRoutes = void 0;
const express_1 = __importDefault(require("express"));
const hero_controller_1 = require("./hero.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const router = express_1.default.Router();
router.get("/", hero_controller_1.HeroController.getHero);
router.patch("/", authMiddleware_1.authMiddleware, hero_controller_1.HeroController.updateHero);
router.delete("/", authMiddleware_1.authMiddleware, hero_controller_1.HeroController.deleteHero); // ✅ নতুন
exports.HeroRoutes = router;
