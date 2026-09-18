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

const getAllUsers = async (query: any = {}) => {
  const { search, role, status } = query;
  
  const filter: any = { isDeleted: false };
  
  if (role) filter.role = role;
  if (status) filter.isActive = status;
  
  if (search) {
    filter.$or = [
      { name: { $regex: search, $options: "i" } },
      { email: { $regex: search, $options: "i" } },
      { companyName: { $regex: search, $options: "i" } },
    ];
  }
  
  const result = await User.find(filter).select("-password").sort({ createdAt: -1 });
  return result;
};

// 🔍 Get single user
const getUserById = async (id: string) => {
  const user = await User.findById(id).select("-password");
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }
  return user;
};

// ✏️ Update user
const updateUser = async (id: string, payload: Partial<IUser>) => {
  // 🔥 Sensitive fields remove
  delete payload.password;
  delete payload.auths;
  
  const user = await User.findByIdAndUpdate(id, payload, {
    new: true,
    runValidators: true,
  }).select("-password");
  
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }
  return user;
};

// 🔄 Change user role
const changeUserRole = async (id: string, role: string) => {
  const user = await User.findByIdAndUpdate(
    id,
    { role },
    { new: true, runValidators: true }
  ).select("-password");
  
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }
  return user;
};

// 🔄 Change user status
const changeUserStatus = async (id: string, status: string) => {
  const user = await User.findByIdAndUpdate(
    id,
    { isActive: status },
    { new: true, runValidators: true }
  ).select("-password");
  
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }
  return user;
};

// 🗑️ Delete user (soft delete)
const deleteUser = async (id: string) => {
  const user = await User.findByIdAndUpdate(
    id,
    { isDeleted: true },
    { new: true }
  );
  
  if (!user) {
    throw new AppError(httpStatus.NOT_FOUND, "User not found");
  }
  return user;
};

export const userService = {
  createUser,
  getMe,
  updateMe,
  getAllUsers,
  getUserById,
  updateUser,
  changeUserRole,
  changeUserStatus,
  deleteUser,
};
