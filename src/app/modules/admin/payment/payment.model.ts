import { Schema, model } from "mongoose";
import { IPayment, PAYMENT_STATUS } from "./payment.interface";

const paymentSchema = new Schema<IPayment>(
  {
    transactionId: { type: String, required: true },
    amount: { type: Number, required: true },
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: "Booking",
      required: true,
    },
    status: { type: String, enum: PAYMENT_STATUS, required: true },
  },
  { timestamps: true },
);

export const Payment = model<IPayment>("Payment", paymentSchema);
