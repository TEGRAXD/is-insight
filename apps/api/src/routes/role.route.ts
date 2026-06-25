import { Hono } from "hono";
import { RoleController } from "../controllers/role.controller";

export const roleRoute = new Hono()
  .get("/", RoleController.getAll)
  .post("/", RoleController.create)
  .get("/:id", RoleController.getById)
  .put("/:id", RoleController.update)
  .delete("/:id", RoleController.delete);
