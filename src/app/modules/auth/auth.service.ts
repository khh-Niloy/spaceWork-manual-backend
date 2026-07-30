import AppError from "../../error/AppError";
import { IUser, Roles } from "../user/user.interface";
import { User } from "../user/user.model";
import { jwtManagement } from "../../utils/jwtManagement";
import bcryptjs from "bcryptjs";
import { envVars } from "../../config/env";

const register = async (payload: Partial<IUser>) => {
  payload.role = Roles.MEMBER;
  payload.password = await bcryptjs.hash(
    payload.password as string,
    Number(envVars.BCRYPT_SALT_ROUND),
  );

  const newUser = await User.create(payload);
  const jwtPayload = {
    userId: newUser?._id,
    email: newUser?.email,
    role: newUser?.role,
  };

  const { accessToken, refreshToken } =
    jwtManagement.createAccessAndRefreshToken(jwtPayload);

  return { newUser, accessToken, refreshToken };
};

const login = async (payload: Partial<IUser>) => {
  const user = await User.findOne({ email: payload.email }).select("+password");

  if (!user) {
    throw new AppError(401, "user does not exist");
  }

  const checkPass = await bcryptjs.compare(
    payload.password as string,
    user?.password as string,
  );

  if (!checkPass) {
    throw new AppError(403, "password did not match!");
  }

  const jwtPayload = {
    userId: user?._id,
    email: user?.email,
    role: user?.role,
  };

  const { accessToken, refreshToken } =
    jwtManagement.createAccessAndRefreshToken(jwtPayload);

  return { accessToken, refreshToken };
};

export const authService = {
  register,
  login,
};
