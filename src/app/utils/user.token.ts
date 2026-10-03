import httpStatus from "http-status-codes";
import { JwtPayload } from "jsonwebtoken";
import { IsActive, IUser } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";
import { generateToken, verifyToken } from "./jwt";
import { envVarse } from "../config/env";
import AppError from "../errorHelper/AppError";

// ============================================
// 🔐 Create Access + Refresh Token (Login/Register)
// ============================================
export const createUserToken = (user: Partial<IUser>) => {
    const jwtPayload = {
        role: user.role,
        userId: user._id,
        email: user.email,
    };

    // ✅ Access token — short lived, access secret দিয়ে
    const accessToken = generateToken(
        jwtPayload,
        envVarse.JWT_ACCESS_SECRET,
        envVarse.JWT_ACCESS_EXPIRE
    );

    // ✅ Refresh token — long lived, refresh secret দিয়ে
    const refreshToken = generateToken(
        jwtPayload,
        envVarse.JWT_REFRESH_SECRET,
        envVarse.JWT_REFRESH_EXPIRE
    );

    return {
        accessToken,
        refreshToken,
    };
};

// ============================================
// 🔄 Generate New Access Token from Refresh Token
// ============================================
export const createNewAccessTokenWithRefreshToken = async (refreshToken: string) => {
    // ✅ Refresh token verify — REFRESH secret দিয়ে
    const verifiedRefreshToken = verifyToken(
        refreshToken,
        envVarse.JWT_REFRESH_SECRET
    ) as JwtPayload;

    const isUserExist = await User.findOne({ email: verifiedRefreshToken.email });

    if (!isUserExist) {
        throw new AppError(httpStatus.BAD_REQUEST, "User not found");
    }

    if (
        isUserExist.isActive === IsActive.BLOCKED ||
        isUserExist.isActive === IsActive.INACTIVE
    ) {
        throw new AppError(
            httpStatus.BAD_REQUEST,
            `User is ${isUserExist.isActive}`
        );
    }

    if (isUserExist.isDeleted) {
        throw new AppError(httpStatus.BAD_REQUEST, "User is deleted");
    }

    const jwtPayload = {
        role: isUserExist.role,
        email: isUserExist.email,
        userId: isUserExist._id,
    };

    // ✅ নতুন access token — ACCESS secret দিয়ে
    const accessToken = generateToken(
        jwtPayload,
        envVarse.JWT_ACCESS_SECRET,
        envVarse.JWT_ACCESS_EXPIRE
    );

    return accessToken;
};