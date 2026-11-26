"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BlogRoutes = void 0;
const express_1 = __importDefault(require("express"));
const blog_controller_1 = require("./blog.controller");
const router = express_1.default.Router();
router.get("/", blog_controller_1.BlogController.getAll);
router.post("/", blog_controller_1.BlogController.create);
router.patch("/:id", blog_controller_1.BlogController.update);
router.delete("/:id", blog_controller_1.BlogController.remove);
exports.BlogRoutes = router;
