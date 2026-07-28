import { Types } from "mongoose";
import { Booking } from "../booking/booking.model";
import { getTransactionId } from "../../../utils/getTransactionId";
import { User } from "../../user/user.model";
import { JwtPayload } from "jsonwebtoken";
import { sslService } from "./sslcommerz.service";
import { ISSLCommerz } from "./sslcommerz.interface";
import { Payment } from "./payment.model";
import { PAYMENT_STATUS } from "./payment.interface";
import { BookingStatus } from "../booking/booking.interface";

const makePayment = async (bookingId: string, user: JwtPayload) => {
  const booking = await Booking.findById(new Types.ObjectId(bookingId));
  if (!booking) {
    throw new Error("Booking not found");
  }

  const userInfo = await User.findById(user.userId);

  const sslPayload = {
    amount: booking.totalAmount,
    transactionId: getTransactionId(),
    name: userInfo?.name,
    email: userInfo?.email,
    phoneNumber: userInfo?.phone,
    address: userInfo?.address,
  };

  const payment = await sslService.sslPaymentInit(sslPayload as ISSLCommerz);

  const payRec = await Payment.create({
    transactionId: sslPayload.transactionId,
    amount: sslPayload.amount,
    bookingId: new Types.ObjectId(bookingId),
    status: PAYMENT_STATUS.UNPAID,
  });

  //   console.log(payment.GatewayPageURL);
  return { url: payment.GatewayPageURL, payRec };
};

const successPay = async (transactionId: string) => {
  const payment = await Payment.findOne({ transactionId: transactionId });
  if (!payment) {
    throw new Error("Payment not found");
  }

  console.log(payment);

  payment.status = PAYMENT_STATUS.PAID;
  await payment.save();

  await Booking.findByIdAndUpdate(payment.bookingId, {
    status: BookingStatus.PAYMENT_SUCCESS,
  });

  return payment;
};

const failPay = async (transactionId: string) => {
  const payment = await Payment.findOne({ transactionId: transactionId });

  if (!payment) {
    throw new Error("Payment not found");
  }

  payment.status = PAYMENT_STATUS.FAILED;
  await payment.save();

  return payment;
};

const cancelPay = async (transactionId: string) => {
  const payment = await Payment.findOne({ transactionId: transactionId });

  if (!payment) {
    throw new Error("Payment not found");
  }

  payment.status = PAYMENT_STATUS.CANCELLED;
  await payment.save();

  return payment;
};

export const paymentService = {
  makePayment,
  successPay,
  failPay,
  cancelPay,
  //   validatePayment,
};
