import { Response } from "express";

const options = {
  httpOnly: true,
  secure: true,
  sameSite: "none" as const,
};

const setCookie = (
  res: Response,
  accessToken: string,
  refreshToken: string,
) => {
  res.cookie("accessToken", accessToken, options);
  res.cookie("refreshToken", refreshToken, options);
};

const clearCookie = (res: Response) => {
  res.clearCookie("accessToken", options);
  res.clearCookie("refreshToken", options);
};

export const cookiesManagement = {
  setCookie,
  clearCookie,
};
