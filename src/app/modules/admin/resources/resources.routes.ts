import { Router } from "express";
import { resourceController } from "./resouce.controller";

export const resoucesRoutes = Router();

resoucesRoutes.post("/", resourceController.createResource);
resoucesRoutes.get("/:id", resourceController.getSingleResource);
resoucesRoutes.put("/:id", resourceController.updateResource);
resoucesRoutes.delete("/:id", resourceController.deleteResource);
resoucesRoutes.get("/space/:spaceId", resourceController.getResourceBySpaceId);
