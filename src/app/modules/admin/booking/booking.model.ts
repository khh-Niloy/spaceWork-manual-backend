import { Schema, model } from "mongoose";
import { IBooking, BookingStatus } from "./booking.interface";

const bookingSchema = new Schema<IBooking>(
  {
    resourceId: {
      type: Schema.Types.ObjectId,
      ref: "Resource",
      required: true,
    },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    totalAmount: { type: Number, required: true },
    status: {
      type: String,
      enum: BookingStatus,
      default: BookingStatus.PAYMENT_PENDING,
    },
  },
  { timestamps: true },
);

bookingSchema.index(
  { resourceId: 1, endTime: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: {
        $in: [
          BookingStatus.PAYMENT_PENDING,
          BookingStatus.PAYMENT_SUCCESS,
          BookingStatus.COMPLETED,
        ],
      },
    },
  },
);

export const Booking = model<IBooking>("Booking", bookingSchema);
