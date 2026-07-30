import { Router } from "express";
import { bookingController } from "./booking.controller";
import { authCheck } from "../../../middleware/authCheck";

export const bookingRoutes = Router();

bookingRoutes.post("/", authCheck, bookingController.createBooking);
bookingRoutes.patch("/cancel/:id", authCheck, bookingController.cancelBooking);
