import { Router } from "express";
import { authRoutes } from "./modules/auth/auth.routes";
import { spaceRoutes } from "./modules/admin/space/space.routes";
import { resoucesRoutes } from "./modules/admin/resources/resources.routes";

export const routes = Router();

routes.use("/auth", authRoutes);
routes.use("/space", spaceRoutes);
routes.use("/resource", resoucesRoutes);
