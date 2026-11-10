"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EducationRoutes = void 0;
const express_1 = __importDefault(require("express"));
const education_controller_1 = require("./education.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const router = express_1.default.Router();
router.get("/", education_controller_1.EducationController.getAll);
router.post("/", authMiddleware_1.authMiddleware, education_controller_1.EducationController.create);
router.patch("/:id", authMiddleware_1.authMiddleware, education_controller_1.EducationController.update);
router.delete("/:id", authMiddleware_1.authMiddleware, education_controller_1.EducationController.remove);
exports.EducationRoutes = router;
