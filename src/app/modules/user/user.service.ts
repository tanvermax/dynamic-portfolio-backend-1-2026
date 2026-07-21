import httpStatus from "http-status-codes";
import bcryptjs from "bcryptjs";
import AppError from "../../errorHelper/AppError";
import { IAuthProvider, IUser, Role } from "./user.interface";
import { User } from "./user.model";

const createUser = async (payload: Partial<IUser>) => {
  const { email, password, role, ...rest } = payload;

  const isUserExist = await User.findOne({ email });
  if (isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User with this email already exists!");
  }

  if (!password) {
    throw new AppError(httpStatus.BAD_REQUEST, "Password is required for registration");
  }

  // Hash Password
  const hashedPassword = await bcryptjs.hash(password, 10);

  // Default credentials auth provider
  const authProvider: IAuthProvider = {
    provider: "creadentials",
    providerId: email as string,
  };

  // If role is passed from frontend, use it; otherwise default to USER
  const userRole = role ? role : Role.USER;

  const newUser = await User.create({
    email,
    password: hashedPassword,
    role: userRole,
    isVerified: true,
    auths: [authProvider],
    ...rest,
  });

  // Exclude password from returned document
  const userResponse = newUser.toObject();
  delete userResponse.password;

  return userResponse;
};

const getMe = async (userId: string) => {
  const user = await User.findById(userId).select("-password");
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User profile not found");
  }
  return user;
};

export const userService = {
  createUser,
  getMe,
};