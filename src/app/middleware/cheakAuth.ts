import httpStatus from "http-status-codes";
import { NextFunction, Request, Response } from "express";
import AppError from "../errorHelper/AppError";
import { verifyToken } from "../utils/jwt";
import { JwtPayload } from "jsonwebtoken";
import { envVarse } from "../config/env";
import { IsActive } from "../modules/user/user.interface";
import { User } from "../modules/user/user.model";

export const cheakAuth =
  (...authRoles: string[]) =>
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      // 🔥 Token বের করুন — দুটো source থেকে
      const authHeader = req.headers.authorization;
      const cookieToken = req.cookies?.accessToken;

      const accesToken = authHeader?.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : cookieToken;

      // 🔥 Debug log — সঠিক variable
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━");
      console.log("🌐 URL:", req.method, req.originalUrl);
      console.log("🔑 Header:", authHeader || "MISSING");
      console.log(
        "🎫 Token:",
        accesToken ? `${accesToken.slice(0, 30)}...` : "MISSING"
      );
      console.log(
        "🔒 Secret prefix:",
        envVarse.JWT_ACCESS_SECRET?.slice(0, 10) || "UNDEFINED"
      );
      console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━");

      if (!accesToken) {
        throw new AppError(httpStatus.UNAUTHORIZED, "No token found");
      }

      // 🔥 FIX: JWT_ACCESS_SECRET (দুই S) — login-এর সাথেই মিলবে
      const verifiedToken = verifyToken(
        accesToken,
        envVarse.JWT_ACCESS_SECRET
      ) as JwtPayload;

      const isUserExist = await User.findOne({ email: verifiedToken.email });
      if (!isUserExist) {
        throw new AppError(httpStatus.BAD_REQUEST, "User does not exist");
      }
      if (!isUserExist.isVerified) {
        throw new AppError(httpStatus.BAD_REQUEST, "User is not verified");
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

      if (!authRoles.includes(verifiedToken.role)) {
        throw new AppError(
          httpStatus.FORBIDDEN,
          "You are not permitted to view this route!!!"
        );
      }

      req.user = verifiedToken;
      next();
    } catch (error) {
      console.log("❌ JWT Error:", (error as Error).message);
      next(error);
    }
  };