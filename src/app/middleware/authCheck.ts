import { NextFunction, Request, Response } from "express";
import { jwtManagement } from "../utils/jwtManagement";
import { envVars } from "../config/env";
import { User } from "../modules/user/user.model";
import { JwtPayload } from "jsonwebtoken";
import AppError from "../error/AppError";

export const authCheck = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const accessToken = req.cookies.accessToken;

    const userInfoFromToken = jwtManagement.verifyToken(
      accessToken,
      envVars.JWT_ACCESS_SECRET,
    ) as JwtPayload;

    const user = await User.findById(userInfoFromToken.userId);

    if (!user) {
      throw new AppError(403, "you are not authorized user to access");
    }

    if (user.isBlocked || user.isDeleted) {
      throw new AppError(403, "you have no longer access to visit this route!");
    }

    req.user = userInfoFromToken;

    console.log(req.user);

    next();
  } catch (error) {
    next(error);
  }
};
