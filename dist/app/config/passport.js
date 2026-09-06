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
/* eslint-disable @typescript-eslint/no-explicit-any */
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const passport_1 = __importDefault(require("passport"));
const passport_google_oauth20_1 = require("passport-google-oauth20");
const passport_local_1 = require("passport-local");
const user_interface_1 = require("../modules/user/user.interface");
const user_model_1 = require("../modules/user/user.model");
const env_1 = require("./env");
// 1. Local Strategy (Email & Password Authentication)
passport_1.default.use(new passport_local_1.Strategy({
    usernameField: "email",
    passwordField: "password",
}, (email, password, done) => __awaiter(void 0, void 0, void 0, function* () {
    var _a;
    try {
        const isUserExist = yield user_model_1.User.findOne({ email }).select("+password");
        // ১. ইউজার না থাকলে
        if (!isUserExist) {
            return done(null, false, { message: "User does not exist" });
        }
        // ২. অ্যাকাউন্ট স্ট্যাটাস চেক (BLOCKED / INACTIVE)
        if (isUserExist.isActive === user_interface_1.IsActive.BLOCKED ||
            isUserExist.isActive === user_interface_1.IsActive.INACTIVE) {
            return done(null, false, {
                message: `User account is ${isUserExist.isActive.toLowerCase()}`,
            });
        }
        // ৩. অ্যাকাউন্ট ডিলিট করা আছে কিনা
        if (isUserExist.isDeleted) {
            return done(null, false, { message: "User account is deleted" });
        }
        // ৪. শুধু গুগল দিয়ে রেজিস্টার করা থাকলে এবং পাসওয়ার্ড সেট না থাকলে
        const isGoogleAuthenticated = (_a = isUserExist.auths) === null || _a === void 0 ? void 0 : _a.some((providerObjects) => providerObjects.provider === "google");
        if (isGoogleAuthenticated && !isUserExist.password) {
            return done(null, false, {
                message: "You authenticated via Google. Please log in with Google.",
            });
        }
        // ৫. পাসওয়ার্ড ম্যাচ করা
        const isPasswordMatched = yield bcryptjs_1.default.compare(password, isUserExist.password);
        if (!isPasswordMatched) {
            return done(null, false, { message: "Password does not match" });
        }
        return done(null, isUserExist);
    }
    catch (error) {
        console.log("Passport Local Strategy Error:", error);
        return done(error);
    }
})));
// 2. Google OAuth 2.0 Strategy
passport_1.default.use(new passport_google_oauth20_1.Strategy({
    clientID: env_1.envVarse.GOOGLE_CLIENT_ID,
    clientSecret: env_1.envVarse.GOOGLE_CLIENT_SECRET,
    callbackURL: env_1.envVarse.GOOGLE_CALL_BACK_URL,
}, (accessToken, refreshToken, profile, done) => __awaiter(void 0, void 0, void 0, function* () {
    var _a, _b, _c, _d;
    try {
        const email = (_a = profile.emails) === null || _a === void 0 ? void 0 : _a[0].value;
        if (!email) {
            return done(null, false, { message: "No email found from Google profile" });
        }
        let isUserExist = yield user_model_1.User.findOne({ email });
        if (isUserExist) {
            // ইউজার যদি ইনঅ্যাক্টিভ বা ব্লকড থাকে
            if (isUserExist.isActive === user_interface_1.IsActive.BLOCKED ||
                isUserExist.isActive === user_interface_1.IsActive.INACTIVE) {
                return done(null, false, {
                    message: `User account is ${isUserExist.isActive.toLowerCase()}`,
                });
            }
            // ইউজার যদি ডিলিটেড থাকে
            if (isUserExist.isDeleted) {
                return done(null, false, { message: "User account is deleted" });
            }
            // যদি ইউজার আগে ইমেইল দিয়ে রেজিস্টার করে থাকে, তবে গুগল Auth Provider যোগ করা
            const hasGoogleAuth = (_b = isUserExist.auths) === null || _b === void 0 ? void 0 : _b.some((auth) => auth.provider === "google");
            if (!hasGoogleAuth) {
                isUserExist.auths.push({
                    provider: "google",
                    providerId: profile.id,
                });
                yield isUserExist.save();
            }
        }
        else {
            // নতুন ইউজার তৈরি
            isUserExist = yield user_model_1.User.create({
                email,
                name: profile.displayName,
                picture: ((_d = (_c = profile.photos) === null || _c === void 0 ? void 0 : _c[0]) === null || _d === void 0 ? void 0 : _d.value) || null,
                role: user_interface_1.Role.USER,
                isVerified: true,
                auths: [
                    {
                        provider: "google",
                        providerId: profile.id,
                    },
                ],
            });
        }
        return done(null, isUserExist);
    }
    catch (error) {
        console.log("Passport Google Strategy Error:", error);
        return done(error);
    }
})));
// 3. Serialization & Deserialization (JWT-based Auth-এর ক্ষেত্রে Session না থাকলেও সেইফটি মেইনটেইন করে)
passport_1.default.serializeUser((user, done) => {
    done(null, user._id);
});
passport_1.default.deserializeUser((id, done) => __awaiter(void 0, void 0, void 0, function* () {
    try {
        const user = yield user_model_1.User.findById(id);
        done(null, user);
    }
    catch (error) {
        console.log("Passport Deserialize Error:", error);
        done(error);
    }
}));
exports.default = passport_1.default;
