import { NextFunction, Request, Response } from "express";
import { resoucesService } from "./resouce.service";
import { responseManager } from "../../../utils/responseManager";

const createResource = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await resoucesService.createResource(req.body);
    responseManager.success(res, {
      statusCode: 201,
      message: "Resource created successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getSingleResource = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await resoucesService.getSingleResource(
      req.params.id as string,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Resource fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const deleteResource = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await resoucesService.deleteResource(
      req.params.id as string,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Resource deleted successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const updateResource = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const result = await resoucesService.updateResource(
      req.params.id as string,
      req.body,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Resource updated successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

const getResourceBySpaceId = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    console.log("hello", req.params.spaceId);
    const result = await resoucesService.getResourceBySpaceId(
      req.params.spaceId as string,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Resource fetched successfully",
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const resourceController = {
  createResource,
  updateResource,
  deleteResource,
  getSingleResource,
  getResourceBySpaceId,
};
