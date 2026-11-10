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
var __rest = (this && this.__rest) || function (s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const http_status_1 = __importDefault(require("http-status"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_model_1 = require("./auth.model");
const env_1 = require("../../config/env");
// Register — শুধু প্রথম user কে allow করবে
const registerUser = (payload) => __awaiter(void 0, void 0, void 0, function* () {
    const userCount = yield auth_model_1.User.countDocuments();
    // if (userCount > 0) {
    //   throw Object.assign(new Error("Admin already exists. Please login."), {
    //     statusCode: httpStatus.FORBIDDEN,
    //   });
    // }
    const { name, email, password } = payload;
    if (!name || !email || !password) {
        throw Object.assign(new Error("All fields are required"), {
            statusCode: http_status_1.default.BAD_REQUEST,
        });
    }
    const hashedPassword = yield bcryptjs_1.default.hash(password, 10);
    const user = yield auth_model_1.User.create({
        name,
        email,
        password: hashedPassword,
        role: "admin",
    });
    // password বাদ দিয়ে return
    const _a = user.toObject(), { password: _pw } = _a, safeUser = __rest(_a, ["password"]);
    return safeUser;
});
// Login
const loginUser = (email, password) => __awaiter(void 0, void 0, void 0, function* () {
    if (!email || !password) {
        throw Object.assign(new Error("Email and password are required"), {
            statusCode: http_status_1.default.BAD_REQUEST,
        });
    }
    const user = yield auth_model_1.User.findOne({ email });
    if (!user) {
        throw Object.assign(new Error("Invalid email or password"), {
            statusCode: http_status_1.default.UNAUTHORIZED,
        });
    }
    const match = yield bcryptjs_1.default.compare(password, user.password);
    if (!match) {
        throw Object.assign(new Error("Invalid email or password"), {
            statusCode: http_status_1.default.UNAUTHORIZED,
        });
    }
    // JWT তৈরি
    const token = jsonwebtoken_1.default.sign({ id: user._id, email: user.email, role: user.role }, env_1.envVarse.JWT_ACCESS_SECRET, { expiresIn: "7d" });
    const _a = user.toObject(), { password: _pw } = _a, safeUser = __rest(_a, ["password"]);
    return { token, user: safeUser };
});
// current user
const getMe = (userId) => __awaiter(void 0, void 0, void 0, function* () {
    const user = yield auth_model_1.User.findById(userId).select("-password");
    if (!user) {
        throw Object.assign(new Error("User not found"), {
            statusCode: http_status_1.default.NOT_FOUND,
        });
    }
    return user;
});
exports.AuthService = {
    registerUser,
    loginUser,
    getMe,
};
