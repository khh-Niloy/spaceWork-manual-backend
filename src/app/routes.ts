import { Router } from "express";
import { authRoutes } from "./modules/auth/auth.routes";
import { spaceRoutes } from "./modules/admin/space/space.routes";

export const routes = Router();

routes.use("/auth", authRoutes);
routes.use("/space", spaceRoutes);
