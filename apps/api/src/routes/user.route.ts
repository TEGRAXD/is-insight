import { Hono } from "hono";
import { UserController } from "../controllers/user.controller";

export const userRoute = new Hono()
  .get("/", UserController.getAll)
  .post("/", UserController.create)
  .get("/:id", UserController.getById)
  .put("/:id", UserController.update)
  .delete("/:id", UserController.delete);
