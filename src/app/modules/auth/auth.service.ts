import httpStatus from "http-status";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User } from "./auth.model";
import { envVarse } from "../../config/env";

// Register — শুধু প্রথম user কে allow করবে
const registerUser = async (payload: {
  name: string;
  email: string;
  password: string;
}) => {
  const userCount = await User.countDocuments();

  // if (userCount > 0) {
  //   throw Object.assign(new Error("Admin already exists. Please login."), {
  //     statusCode: httpStatus.FORBIDDEN,
  //   });
  // }

  const { name, email, password } = payload;

  if (!name || !email || !password) {
    throw Object.assign(new Error("All fields are required"), {
      statusCode: httpStatus.BAD_REQUEST,
    });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await User.create({
    name,
    email,
    password: hashedPassword,
    role: "admin",
  });

  // password বাদ দিয়ে return
  const { password: _pw, ...safeUser } = user.toObject();
  return safeUser;
};

// Login
const loginUser = async (email: string, password: string) => {
  if (!email || !password) {
    throw Object.assign(new Error("Email and password are required"), {
      statusCode: httpStatus.BAD_REQUEST,
    });
  }

  const user = await User.findOne({ email });
  if (!user) {
    throw Object.assign(new Error("Invalid email or password"), {
      statusCode: httpStatus.UNAUTHORIZED,
    });
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    throw Object.assign(new Error("Invalid email or password"), {
      statusCode: httpStatus.UNAUTHORIZED,
    });
  }

  // JWT তৈরি
  const token = jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    envVarse.JWT_ACCESS_SECRET!,
    { expiresIn: "7d" },
  );

  const { password: _pw, ...safeUser } = user.toObject();
  return { token, user: safeUser };
};

// current user
const getMe = async (userId: string) => {
  const user = await User.findById(userId).select("-password");
  if (!user) {
    throw Object.assign(new Error("User not found"), {
      statusCode: httpStatus.NOT_FOUND,
    });
  }
  return user;
};

export const AuthService = {
  registerUser,
  loginUser,
  getMe,
};