import { NextFunction, Request, Response } from "express";
import { bookingService } from "./booking.service";
import { responseManager } from "../../../utils/responseManager";

const createBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const newBooking = await bookingService.createBooking(
      req.body,
      req.user.userId,
    );
    responseManager.success(res, {
      statusCode: 201,
      message: "Booking created successfully",
      data: newBooking,
    });
  } catch (error) {
    next(error);
  }
};

const cancelBooking = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const cancelledBooking = await bookingService.cancelBooking(
      req.params.id as string,
    );
    responseManager.success(res, {
      statusCode: 200,
      message: "Booking cancelled successfully",
      data: cancelledBooking,
    });
  } catch (error) {
    next(error);
  }
};

export const bookingController = {
  createBooking,
  cancelBooking,
};
