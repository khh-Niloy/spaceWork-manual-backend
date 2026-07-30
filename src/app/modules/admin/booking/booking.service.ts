import AppError from "../../../error/AppError";
import { IBookingPayload } from "../../../interface/bookingPayload";
import { modifyDateForBooking } from "../../../utils/modifyDateForBooking";
import { Resource } from "../resources/resources.model";
import { BookingStatus } from "./booking.interface";
import { Booking } from "./booking.model";

const createBooking = async (payload: IBookingPayload, userId: string) => {
  try {
    const { date, startTime: sTime, endTime: eTime, resourceId } = payload;

    const startTime = modifyDateForBooking(date, Number(sTime));
    const endTime = modifyDateForBooking(date, Number(eTime));

    const resource = await Resource.findById(resourceId);
    if (!resource) {
      throw new AppError(404, "Resource not found");
    }

    const totalAmount = resource.hourlyRate * (eTime - sTime);

    // console.log(startTime, endTime, resource);

    const result = await Booking.create({
      resourceId,
      userId,
      startTime,
      endTime,
      totalAmount,
    });
    return result;
  } catch (error: any) {
    if (error.code === 11000) {
      throw new AppError(
        409,
        "This slot was just taken! Try another time slot",
      );
    }
    throw error;
  }
};

const cancelBooking = async (bookingId: string) => {
  const booking = await Booking.findById(bookingId);
  if (!booking) {
    throw new AppError(404, "Booking not found");
  }
  booking.status = BookingStatus.CANCELLED;
  await booking.save();
  return booking;
};

export const bookingService = {
  createBooking,
  cancelBooking,
};
