import { Hono } from "hono";
import { OperatorController } from "@/controllers/operator.controller";

export const operatorRoute = new Hono()
  .get("/", OperatorController.getAll)
  .post("/", OperatorController.create)
  .get("/:id", OperatorController.getById)
  .put("/:id", OperatorController.update)
  .delete("/:id", OperatorController.delete)
  .post("/import", OperatorController.importOperators);
