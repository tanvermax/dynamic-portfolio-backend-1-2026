"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectRoutes = void 0;
const express_1 = __importDefault(require("express"));
const project_controller_1 = require("./project.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const router = express_1.default.Router();
router.get("/", project_controller_1.ProjectController.getAll);
router.post("/", authMiddleware_1.authMiddleware, project_controller_1.ProjectController.create);
router.patch("/:id", authMiddleware_1.authMiddleware, project_controller_1.ProjectController.update);
router.delete("/:id", authMiddleware_1.authMiddleware, project_controller_1.ProjectController.remove);
exports.ProjectRoutes = router;
