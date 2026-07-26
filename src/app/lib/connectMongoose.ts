import mongoose from "mongoose";
import { envVars } from "../config/env";
import { logger } from "../utils/logger";
import AppError from "../error/AppError";

export const connectMongoose = async () => {
  try {
    await mongoose.connect(envVars.MONGO_URI);
    logger.log("mongoose connected");
  } catch (error) {
    logger.error(error);
  }
};
