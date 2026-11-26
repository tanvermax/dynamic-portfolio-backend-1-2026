"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SkillRoutes = void 0;
const express_1 = __importDefault(require("express"));
const skill_controller_1 = require("./skill.controller");
const router = express_1.default.Router();
router.get("/", skill_controller_1.SkillController.getAll);
router.post("/", skill_controller_1.SkillController.create);
router.patch("/:id", skill_controller_1.SkillController.update);
router.delete("/:id", skill_controller_1.SkillController.remove);
exports.SkillRoutes = router;
