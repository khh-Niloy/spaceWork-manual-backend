import express, { Request, Response } from "express";
import { globalErrorHandler } from "./app/error/globalErrorHandler";
import { routes } from "./app/routes";
import cookieParser from "cookie-parser";

export const app = express();
app.use(cookieParser());
app.use(express.json());

app.use("/api/v1", routes);

app.get("/", (req: Request, res: Response) => {
  res.json({
    message: "Welcome to spaceWork backend!",
  });
});

app.use(globalErrorHandler);
