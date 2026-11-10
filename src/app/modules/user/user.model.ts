import { Schema, model, models } from "mongoose";
import bcryptjs from "bcryptjs";
import {
  IUser,
  UserModel,
  Role,
  IsActive,
  IAuthProvider,
} from "./user.interface";

const authProviderSchema = new Schema<IAuthProvider>(
  {
    provider: {
      type: String,
      enum: ["google", "credentials"],
      required: true,
    },
    providerId: { type: String, required: true },
  },
  { _id: false }
);

const userSchema = new Schema<IUser, UserModel>(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      select: false,
      minlength: 6,
    },
    phone: { type: String },
    address: { type: String },
    picture: { type: String, default: null },
    role: {
      type: String,
      enum: Object.values(Role),
      default: Role.USER,
    },
    isActive: {
      type: String,
      enum: Object.values(IsActive),
      default: IsActive.ACTIVE,
    },
    isVerified: { type: Boolean, default: false },
    isDeleted: { type: Boolean, default: false },
    auths: { type: [authProviderSchema], default: [] },
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// ---------- Password hash (pre-save) ----------
userSchema.pre("save", async function (next) {
  const user = this as IUser;

  if (!user.password ) {
    return next();
  }

  user.password = await bcryptjs.hash(user.password, 10);
  next();
});

// ---------- Static: email দিয়ে খোঁজা ----------
userSchema.statics.isUserExistsByEmail = async function (
  email: string
): Promise<IUser | null> {
  return await this.findOne({ email }).select("+password");
};

// ---------- Static: password মেলানো ----------
userSchema.statics.isPasswordMatched = async function (
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> {
  return await bcryptjs.compare(plainPassword, hashedPassword);
};

// ---------- Query middleware: deleted user hide করো ----------
userSchema.pre("find", function (next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

userSchema.pre("findOne", function (next) {
  this.findOne({ isDeleted: { $ne: true } });
  next();
});

// ✅ OverwriteModelError fix
export const User =
  (models.User as UserModel) || model<IUser, UserModel>("User", userSchema);