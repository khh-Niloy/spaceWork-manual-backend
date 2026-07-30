import { NextFunction, Request, Response } from "express";
import { authService } from "./auth.service";
import { responseManager } from "../../utils/responseManager";
import { cookiesManagement } from "../../utils/cookiesManagement";
import { jwtManagement } from "../../utils/jwtManagement";

const register = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { newUser, accessToken, refreshToken } = await authService.register(
      req.body,
    );
    cookiesManagement.setCookie(res, accessToken, refreshToken);

    responseManager.success(res, {
      statusCode: 201,
      message: "new user created",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }
};

const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { accessToken, refreshToken } = await authService.login(req.body);
    cookiesManagement.setCookie(res, accessToken, refreshToken);

    responseManager.success(res, {
      statusCode: 200,
      message: "login successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

const logout = async (req: Request, res: Response, next: NextFunction) => {
  try {
    cookiesManagement.clearCookie(res);
    responseManager.success(res, {
      statusCode: 201,
      message: "user log out",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

const generateNewAccessToken = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { accessToken, refreshToken } =
      await jwtManagement.getNewAccessTokenFromRefreshToken(
        req.cookies.refreshToken,
      );
    cookiesManagement.setCookie(res, accessToken, refreshToken);

    responseManager.success(res, {
      statusCode: 200,
      message: "Token refreshed successfully",
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

export const authController = {
  register,
  login,
  logout,
  generateNewAccessToken,
};
