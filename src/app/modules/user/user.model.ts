import { model, Schema } from "mongoose";
import { IAuthProvider, IsActive, IUser, Role } from "./user.interface";

const authproviderschema = new Schema<IAuthProvider>(
  {
    provider: { type: String, required: true },
    providerId: { type: String, required: true },
  },
  {
    versionKey: false,
    _id: false,
  }
);

const shippingAddressSchema = new Schema(
  {
    label: { type: String, default: "Main Site" },
    address: { type: String, required: true },
    city: { type: String, required: true },
    zone: { type: String },
    isDefault: { type: Boolean, default: false },
  },
  { _id: true }
);

const useSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, select: false, required: true },
    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER,
    },
    phone: { type: Number, index: true },
    picture: { type: String, default: null },
    address: { type: String },
    companyName: { type: String },
    binOrTaxId: { type: String },
    shippingAddresses: [shippingAddressSchema],
    isDeleted: { type: Boolean, default: false },
    isActive: {
      type: String,
      enum: Object.values(IsActive),
      default: IsActive.ACTIVE,
    },
    isVerified: { type: Boolean, default: false },
    auths: [authproviderschema],
  },
  {
    timestamps: true,
  }
);

export const User = model<IUser>("User", useSchema);