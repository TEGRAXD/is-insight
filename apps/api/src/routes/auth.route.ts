import { Hono } from "hono";
import { AuthController } from "@/controllers/auth.controller";

export const authRoute = new Hono().post("/login", AuthController.login);
