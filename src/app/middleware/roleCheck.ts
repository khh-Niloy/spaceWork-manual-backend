import { NextFunction, Request, Response } from "express";
import { Roles } from "../modules/user/user.interface";
import AppError from "../error/AppError";

export const roleCheck = (...roles: Roles[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = req.user;
      if (!roles.includes(user.role)) {
        throw new AppError(
          403,
          "you are not permitted to visit this route with this role",
        );
      }
      console.log(user);
      next();
    } catch (error) {
      next(error);
    }
  };
};
