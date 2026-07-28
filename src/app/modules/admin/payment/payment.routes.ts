import { Router } from "express";
import { paymentController } from "./payment.controller";
import { authCheck } from "../../../middleware/authCheck";

export const paymentRoutes = Router();

paymentRoutes.get("/:bookingId", authCheck, paymentController.makePayment);

paymentRoutes.post("/success", paymentController.successPayment);
paymentRoutes.post("/fail", paymentController.failPayment);
paymentRoutes.post("/cancel", paymentController.cancelPayment);
