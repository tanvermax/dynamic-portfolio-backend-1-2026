"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authMiddleware = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const http_status_1 = __importDefault(require("http-status"));
const env_1 = require("../config/env");
const authMiddleware = (req, res, next) => {
    var _a;
    try {
        const token = (_a = req.cookies) === null || _a === void 0 ? void 0 : _a.token;
        if (!token) {
            return res
                .status(http_status_1.default.UNAUTHORIZED)
                .json({ success: false, message: "Not authorized, no token" });
        }
        const decoded = jsonwebtoken_1.default.verify(token, env_1.envVarse.JWT_ACCESS_SECRET);
        req.user = {
            id: decoded.id,
            email: decoded.email,
            role: decoded.role,
        };
        next();
    }
    catch (_b) {
        return res
            .status(http_status_1.default.UNAUTHORIZED)
            .json({ success: false, message: "Invalid or expired token" });
    }
};
exports.authMiddleware = authMiddleware;
