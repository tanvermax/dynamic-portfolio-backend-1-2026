"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogRoutes = void 0;
const express_1 = __importDefault(require("express"));
const blog_controller_1 = require("./blog.controller");
const authMiddleware_1 = require("../../middleware/authMiddleware");
const router = express_1.default.Router();
router.get("/", blog_controller_1.BlogController.getAll);
router.post("/", authMiddleware_1.authMiddleware, blog_controller_1.BlogController.create);
router.patch("/:id", authMiddleware_1.authMiddleware, blog_controller_1.BlogController.update);
router.delete("/:id", authMiddleware_1.authMiddleware, blog_controller_1.BlogController.remove);
exports.BlogRoutes = router;
