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

  const hashedPassword = await bcryptjs.hash(password, 10);

  const authProvider: IAuthProvider = {
    provider: "creadentials",
    providerId: email as string,
  };

  const userRole = role ? role : Role.USER;

  const newUser = await User.create({
    email,
    password: hashedPassword,
    role: userRole,
    isVerified: true,
    auths: [authProvider],
    ...rest,
  });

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

const updateMe = async (userId: string, payload: Partial<IUser>) => {
  // Restrict sensitive fields from being updated directly via this service
  delete payload.role;
  delete payload.password;
  delete payload.email;

  const updatedUser = await User.findByIdAndUpdate(userId, payload, {
    new: true,
    runValidators: true,
  }).select("-password");

  if (!updatedUser) {
    throw new AppError(httpStatus.NOT_FOUND, "User profile not found");
  }
  return updatedUser;
};

export const userService = {
  createUser,
  getMe,
  updateMe,
};