import { Model, Types } from "mongoose";

// ---------- Enums ----------
export enum Role {
  ADMIN = "admin",
  USER = "user",
}

export enum IsActive {
  ACTIVE = "active",
  INACTIVE = "inactive",
  BLOCKED = "blocked",
}

// ---------- Auth Provider (Google / Local) ----------
export interface IAuthProvider {
  provider: "google" | "credentials";
  providerId: string;
}

// ---------- User Interface ----------
export interface IUser {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password?: string;         // Google-only user হলে থাকবে না
  phone?: string;
  address?: string;
  picture?: string;
  role: Role;
  isActive: IsActive;
  isVerified: boolean;
  isDeleted: boolean;
  auths: IAuthProvider[];
  createdAt?: Date;
  updatedAt?: Date;
}

// ---------- Static Methods (User model এ define হবে) ----------
export interface UserModel extends Model<IUser> {
  isUserExistsByEmail(email: string): Promise<IUser | null>;
  isPasswordMatched(
    plainPassword: string,
    hashedPassword: string
  ): Promise<boolean>;
}