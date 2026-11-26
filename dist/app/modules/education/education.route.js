"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.EducationRoutes = void 0;
const express_1 = __importDefault(require("express"));
const education_controller_1 = require("./education.controller");
const router = express_1.default.Router();
router.get("/", education_controller_1.EducationController.getAll);
router.post("/", education_controller_1.EducationController.create);
router.patch("/:id", education_controller_1.EducationController.update);
router.delete("/:id", education_controller_1.EducationController.remove);
exports.EducationRoutes = router;
