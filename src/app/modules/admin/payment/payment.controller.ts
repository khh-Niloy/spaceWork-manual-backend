import { NextFunction, Request, Response } from "express";
import { paymentService } from "./payment.service";
import { responseManager } from "../../../utils/responseManager";
import { JwtPayload } from "jsonwebtoken";

const makePayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { url, payRec } = await paymentService.makePayment(
      req.params.bookingId as string,
      req.user as JwtPayload,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Payment initiated successfully",
      data: { url, payRec },
    });
  } catch (error) {
    next(error);
  }
};

const successPayment = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    console.log(req.query.transactionId);
    const payment = await paymentService.successPay(
      req.query.transactionId as string,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Payment validated successfully",
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

const failPayment = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const payment = await paymentService.failPay(
      req.query.transactionId as string,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Payment validated successfully",
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

const cancelPayment = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const payment = await paymentService.cancelPay(
      req.query.transactionId as string,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Payment validated successfully",
      data: payment,
    });
  } catch (error) {
    next(error);
  }
};

export const paymentController = {
  makePayment,
  successPayment,
  failPayment,
  cancelPayment,
};
