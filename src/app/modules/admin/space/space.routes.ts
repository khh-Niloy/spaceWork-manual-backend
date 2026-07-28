import { Router } from "express";
import { spaceController } from "./space.controller";
import { authCheck } from "../../../middleware/authCheck";
import { roleCheck } from "../../../middleware/roleCheck";
import { Roles } from "../../user/user.interface";

export const spaceRoutes = Router();

spaceRoutes.use(authCheck);
// spaceRoutes.use(roleCheck(Roles.ADMIN, Roles.SUPER_ADMIN));

spaceRoutes.post(
  "/",
  roleCheck(Roles.ADMIN, Roles.SUPER_ADMIN),
  spaceController.createSpace,
);
spaceRoutes.get("/", spaceController.getAllSpace);
spaceRoutes.get("/:id", spaceController.getSingleSpace);

spaceRoutes.put(
  "/:id",
  roleCheck(Roles.ADMIN, Roles.SUPER_ADMIN),
  spaceController.updateSpace,
);

spaceRoutes.delete(
  "/:id",
  roleCheck(Roles.ADMIN, Roles.SUPER_ADMIN),
  spaceController.deleteSpace,
);
