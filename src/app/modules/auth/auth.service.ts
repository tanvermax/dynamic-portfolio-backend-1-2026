/* eslint-disable @typescript-eslint/no-unused-vars */
import httpStatus from "http-status-codes";
import AppError from "../../errorHelper/AppError";
import { IUser } from "../user/user.interface";
import { User } from "../user/user.model";
import bcryptjs from "bcryptjs";
import { createNewAccessTokenWithrefreshtoken } from "../../utils/user.token";

const credentialsLogin = async (payload: Partial<IUser>) => {
  const { email, password } = payload;
  const isUserExist = await User.findOne({ email }).select("+password");

  if (!isUserExist) {
    throw new AppError(httpStatus.BAD_REQUEST, "User does not exist");
  }

  if (!isUserExist.password) {
    throw new AppError(httpStatus.BAD_REQUEST, "User password not found");
  }

  const isPasswordMatch = await bcryptjs.compare(
    password as string,
    isUserExist.password
  );

  if (!isPasswordMatch) {
    throw new AppError(httpStatus.BAD_REQUEST, "Invalid password");
  }

  const userObj = isUserExist.toObject();
  delete userObj.password;

  return userObj;
};

const getNewAccessToken = async (refreshToken: string) => {
  const newAccessToken = await createNewAccessTokenWithrefreshtoken(refreshToken);

  return {
    accessToken: newAccessToken,
  };
};

export const AuthService = {
  credentialsLogin,
  getNewAccessToken,
};