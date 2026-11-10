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
exports.AuthController = void 0;
const http_status_1 = __importDefault(require("http-status"));
const auth_service_1 = require("./auth.service");
const env_1 = require("../../config/env");
const register = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const result = yield auth_service_1.AuthService.registerUser(req.body);
        res.status(http_status_1.default.CREATED).json({
            success: true,
            message: "Admin registered successfully",
            data: result,
        });
    }
    catch (err) {
        next(err);
    }
});
const login = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const { email, password } = req.body;
        const { token, user } = yield auth_service_1.AuthService.loginUser(email, password);
        // httpOnly cookie set
        res.cookie("token", token, {
            httpOnly: true,
            secure: env_1.envVarse.NODE_ENV === "production",
            sameSite: env_1.envVarse.NODE_ENV === "production" ? "none" : "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
        });
        res.status(http_status_1.default.OK).json({
            success: true,
            message: "Login successful",
            data: user,
        });
    }
    catch (err) {
        next(err);
    }
});
const logout = (_req, res) => __awaiter(void 0, void 0, void 0, function* () {
    res.clearCookie("token", {
        httpOnly: true,
        secure: env_1.envVarse.NODE_ENV === "production",
        sameSite: env_1.envVarse.NODE_ENV === "production" ? "none" : "lax",
    });
    res.status(http_status_1.default.OK).json({
        success: true,
        message: "Logged out successfully",
    });
});
const me = (req, res, next) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        // authMiddleware থেকে req.user আসবে
        const userId = (_a = req.user) === null || _a === void 0 ? void 0 : _a.id;
        const user = yield auth_service_1.AuthService.getMe(userId);
        res.status(http_status_1.default.OK).json({
            success: true,
            data: user,
        });
    }
    catch (err) {
        next(err);
    }
});
exports.AuthController = { register, login, logout, me };
