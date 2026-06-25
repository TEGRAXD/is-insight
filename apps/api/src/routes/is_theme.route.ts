import { Hono } from "hono";
import { IsThemeController } from "@/controllers/is_theme.controller";

export const isThemeRoute = new Hono()
  .get("/", IsThemeController.getAll)
  .post("/", IsThemeController.create)
  .get("/:id", IsThemeController.getById)
  .put("/:id", IsThemeController.update)
  .delete("/:id", IsThemeController.delete);
