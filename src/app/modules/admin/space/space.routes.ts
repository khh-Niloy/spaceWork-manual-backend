import { Router } from "express";
import { spaceController } from "./space.controller";
import { authCheck } from "../../../middleware/authCheck";
import { roleCheck } from "../../../middleware/roleCheck";
import { Roles } from "../../user/user.interface";

export const spaceRoutes = Router();

spaceRoutes.use(authCheck);
spaceRoutes.use(roleCheck(Roles.ADMIN, Roles.SUPER_ADMIN));

spaceRoutes.post("/", spaceController.createSpace);
spaceRoutes.get("/", spaceController.getAllSpace);
spaceRoutes.get("/:id", spaceController.getSingleSpace);
spaceRoutes.put("/:id", spaceController.updateSpace);
spaceRoutes.delete("/:id", spaceController.deleteSpace);
