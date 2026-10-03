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
exports.createNewAccessTokenWithRefreshToken = exports.createUserToken = void 0;
const http_status_codes_1 = __importDefault(require("http-status-codes"));
const user_interface_1 = require("../modules/user/user.interface");
const user_model_1 = require("../modules/user/user.model");
const jwt_1 = require("./jwt");
const env_1 = require("../config/env");
const AppError_1 = __importDefault(require("../errorHelper/AppError"));
// ============================================
// 🔐 Create Access + Refresh Token (Login/Register)
// ============================================
const createUserToken = (user) => {
    const jwtPayload = {
        role: user.role,
        userId: user._id,
        email: user.email,
    };
    // ✅ Access token — short lived, access secret দিয়ে
    const accessToken = (0, jwt_1.generateToken)(jwtPayload, env_1.envVarse.JWT_ACCESS_SECRET, env_1.envVarse.JWT_ACCESS_EXPIRE);
    // ✅ Refresh token — long lived, refresh secret দিয়ে
    const refreshToken = (0, jwt_1.generateToken)(jwtPayload, env_1.envVarse.JWT_REFRESH_SECRET, env_1.envVarse.JWT_REFRESH_EXPIRE);
    return {
        accessToken,
        refreshToken,
    };
};
exports.createUserToken = createUserToken;
// ============================================
// 🔄 Generate New Access Token from Refresh Token
// ============================================
const createNewAccessTokenWithRefreshToken = (refreshToken) => __awaiter(void 0, void 0, void 0, function* () {
    // ✅ Refresh token verify — REFRESH secret দিয়ে
    const verifiedRefreshToken = (0, jwt_1.verifyToken)(refreshToken, env_1.envVarse.JWT_REFRESH_SECRET);
    const isUserExist = yield user_model_1.User.findOne({ email: verifiedRefreshToken.email });
    if (!isUserExist) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "User not found");
    }
    if (isUserExist.isActive === user_interface_1.IsActive.BLOCKED ||
        isUserExist.isActive === user_interface_1.IsActive.INACTIVE) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, `User is ${isUserExist.isActive}`);
    }
    if (isUserExist.isDeleted) {
        throw new AppError_1.default(http_status_codes_1.default.BAD_REQUEST, "User is deleted");
    }
    const jwtPayload = {
        role: isUserExist.role,
        email: isUserExist.email,
        userId: isUserExist._id,
    };
    // ✅ নতুন access token — ACCESS secret দিয়ে
    const accessToken = (0, jwt_1.generateToken)(jwtPayload, env_1.envVarse.JWT_ACCESS_SECRET, env_1.envVarse.JWT_ACCESS_EXPIRE);
    return accessToken;
});
exports.createNewAccessTokenWithRefreshToken = createNewAccessTokenWithRefreshToken;
