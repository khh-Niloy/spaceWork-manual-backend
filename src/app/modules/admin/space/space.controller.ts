import { NextFunction, Request, Response } from "express";
import { responseManager } from "../../../utils/responseManager";
import { spaceService } from "./space.service";

const createSpace = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await spaceService.createSpace(req.body);
    responseManager.success(res, {
      statusCode: 200,
      message: "Space created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
const getSingleSpace = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await spaceService.getSingleSpace(req.params.id as string);
    responseManager.success(res, {
      statusCode: 200,
      message: "Space fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
const getAllSpace = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await spaceService.getAllSpace();
    responseManager.success(res, {
      statusCode: 200,
      message: "Spaces fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
const updateSpace = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await spaceService.updateSpace(
      req.params.id as string,
      req.body,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Space updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};
const deleteSpace = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const result = await spaceService.deleteSpace(req.params.id as string);
    responseManager.success(res, {
      statusCode: 200,
      message: "Space deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const spaceController = {
  createSpace,
  getSingleSpace,
  getAllSpace,
  updateSpace,
  deleteSpace,
};
