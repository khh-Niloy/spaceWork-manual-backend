import jwt, { JwtPayload, SignOptions } from "jsonwebtoken";
import { envVars } from "../config/env";
import { User } from "../modules/user/user.model";
import AppError from "../error/AppError";

const generateToken = (
  jwtPayload: JwtPayload,
  jwtSecret: string,
  jwtExpiresIn: string,
) => {
  const token = jwt.sign(jwtPayload, jwtSecret, {
    expiresIn: jwtExpiresIn,
  } as SignOptions);
  return token;
};

const verifyToken = (token: string, jwtSecret: string) => {
  const tokenPayload = jwt.verify(token, jwtSecret);
  return tokenPayload;
};

const createAccessAndRefreshToken = (jwtPayload: JwtPayload) => {
  const accessToken = generateToken(
    jwtPayload,
    envVars.JWT_ACCESS_SECRET,
    envVars.JWT_ACCESS_EXPIRES,
  );
  const refreshToken = generateToken(
    jwtPayload,
    envVars.JWT_REFRESH_SECRET,
    envVars.JWT_REFRESH_EXPIRES,
  );

  return {
    accessToken,
    refreshToken,
  };
};

const getNewAccessTokenFromRefreshToken = async (refToken: string) => {
  const tokenPayload = verifyToken(refToken, envVars.JWT_REFRESH_SECRET);

  const { iat, exp, ...jwtPayload } = tokenPayload as JwtPayload;

  const isExist = await User.findById((jwtPayload as JwtPayload).userId);
  if (!isExist) {
    throw new AppError(400, "Your session has expired. Please log in again");
  }

  const { accessToken, refreshToken } = createAccessAndRefreshToken(
    jwtPayload as JwtPayload,
  );

  return { accessToken, refreshToken };
};

export const jwtManagement = {
  generateToken,
  verifyToken,
  createAccessAndRefreshToken,
  getNewAccessTokenFromRefreshToken,
};
