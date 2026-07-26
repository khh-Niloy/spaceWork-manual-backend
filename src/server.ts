import { app } from "./app";
import { envVars } from "./app/config/env";
import { connectMongoose } from "./app/lib/connectMongoose";
import { logger } from "./app/utils/logger";

const startServer = async () => {
  try {
    await connectMongoose();
    app.listen(envVars.PORT, () => {
      logger.log(`Server is running at ${envVars.PORT} port`);
    });
  } catch (error) {
    logger.error(error);
  }
};

startServer();
