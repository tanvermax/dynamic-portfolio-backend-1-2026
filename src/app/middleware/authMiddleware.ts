import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import httpStatus from "http-status";
import { envVarse } from "../config/env";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res
        .status(httpStatus.UNAUTHORIZED)
        .json({ success: false, message: "Not authorized, no token" });
    }

    const decoded = jwt.verify(
      token,
      envVarse.JWT_ACCESS_SECRET as string,
    ) as any;

    (req as any).user = {
      id: decoded.id,
      email: decoded.email,
      role: decoded.role,
    };
    next();
  } catch {
    return res
      .status(httpStatus.UNAUTHORIZED)
      .json({ success: false, message: "Invalid or expired token" });
  }
};