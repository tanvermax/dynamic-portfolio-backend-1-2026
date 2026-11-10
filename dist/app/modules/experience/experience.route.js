"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ExperienceRoutes = void 0;
const express_1 = __importDefault(require("express"));
const experience_controller_1 = require("./experience.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const router = express_1.default.Router();
router.get("/", experience_controller_1.ExperienceController.getAll);
router.post("/", authMiddleware_1.authMiddleware, experience_controller_1.ExperienceController.create);
router.patch("/:id", authMiddleware_1.authMiddleware, experience_controller_1.ExperienceController.update);
router.delete("/:id", authMiddleware_1.authMiddleware, experience_controller_1.ExperienceController.remove);
exports.ExperienceRoutes = router;
