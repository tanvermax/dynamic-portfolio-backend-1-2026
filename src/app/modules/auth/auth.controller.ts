import { Request, Response, NextFunction } from "express";
import httpStatus from "http-status";
import { AuthService } from "./auth.service";
import { envVarse } from "../../config/env";

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await AuthService.registerUser(req.body);
    res.status(httpStatus.CREATED).json({
      success: true,
      message: "Admin registered successfully",
      data: result,
    });
  } catch (err) {
    next(err);
  }
};

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    const { token, user } = await AuthService.loginUser(email, password);

    // httpOnly cookie set
    res.cookie("token", token, {
      httpOnly: true,
      secure: envVarse.NODE_ENV === "production",
      sameSite: envVarse.NODE_ENV === "production" ? "none" : "lax",
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
    });

    res.status(httpStatus.OK).json({
      success: true,
      message: "Login successful",
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

const logout = async (_req: Request, res: Response) => {
  res.clearCookie("token", {
    httpOnly: true,
    secure: envVarse.NODE_ENV === "production",
    sameSite: envVarse.NODE_ENV === "production" ? "none" : "lax",
  });
  res.status(httpStatus.OK).json({
    success: true,
    message: "Logged out successfully",
  });
};

const me = async (req: Request, res: Response, next: NextFunction) => {
  try {
    // authMiddleware থেকে req.user আসবে
    const userId = (req as any).user?.id;
    const user = await AuthService.getMe(userId);
    res.status(httpStatus.OK).json({
      success: true,
      data: user,
    });
  } catch (err) {
    next(err);
  }
};

export const AuthController = { register, login, logout, me };