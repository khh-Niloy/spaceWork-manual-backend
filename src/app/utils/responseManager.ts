import { Response } from "express";

interface IData<T> {
  statusCode: number;
  message: string;
  data: T;
}

const success = <T>(res: Response, data: IData<T>) => {
  res.status(data.statusCode).json({
    success: true,
    message: data.message,
    data: data.data,
  });
};

const error = (res: Response, error: Error, statusCode: number) => {
  res.status(statusCode).json({
    success: false,
    message: error.message,
  });
};

export const responseManager = {
  success,
  error,
};
