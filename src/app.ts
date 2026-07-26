import express, { Request, Response } from "express";
import { globalErrorHandler } from "./app/error/globalErrorHandler";

export const app = express();

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Welcome to spaceWork backend!",
  });
});

app.use(globalErrorHandler);
