import { Types } from "mongoose";

export enum Role {
  SUPER_ADMIN = "SUPER_ADMIN",
  ADMIN = "ADMIN",
  USER = "USER",
  AGENT = "AGENT",
  CORPORATE_BUYER = "CORPORATE_BUYER",
}

export interface IAuthProvider {
  provider: "google" | "creadentials";
  providerId: string;
}

export enum IsActive {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
  BLOCKED = "BLOCKED",
}

export interface IShippingAddress {
  label?: string; // e.g., "Factory Site 1", "Headquarters"
  address: string;
  city: string;
  zone?: string;
  isDefault?: boolean;
}

export interface IUser {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  phone?: number;
  picture?: string;
  address?: string;
  companyName?: string;
  binOrTaxId?: string;
  shippingAddresses?: IShippingAddress[];
  isDeleted?: boolean;
  isActive?: IsActive;
  isVerified?: boolean;
  role: Role;
  auths: IAuthProvider[];
  tansection?: Types.ObjectId[];
  guid?: Types.ObjectId[];
}