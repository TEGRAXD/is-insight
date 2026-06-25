import { Context } from "hono";
import { UserService } from "../services/user.service";

export class UserController {
  static async getAll(c: Context) {
    try {
      const users = await UserService.getAll();
      return c.json({
        success: true,
        message: "Users fetched successfully",
        data: users,
      });
    } catch (error: any) {
      return c.json(
        { success: false, message: error.message, data: null },
        500
      );
    }
  }

  static async getById(c: Context) {
    try {
      const id = c.req.param("id");

      if (!id) {
        return c.json(
          { success: false, message: "ID is required", data: null },
          400
        );
      }

      const user = await UserService.getById(id);
      return c.json({
        success: true,
        message: "User fetched successfully",
        data: user,
      });
    } catch (error: any) {
      return c.json(
        { success: false, message: error.message, data: null },
        404
      );
    }
  }

  static async create(c: Context) {
    try {
      const body = await c.req.json();
      const user = await UserService.create(body);
      return c.json(
        {
          success: true,
          message: "User created successfully",
          data: user,
        },
        201
      );
    } catch (error: any) {
      return c.json(
        { success: false, message: error.message, data: null },
        400
      );
    }
  }

  static async update(c: Context) {
    try {
      const id = c.req.param("id");

      if (!id) {
        return c.json(
          { success: false, message: "ID is required", data: null },
          400
        );
      }

      const body = await c.req.json();
      const user = await UserService.update(id, body);
      return c.json({
        success: true,
        message: "User updated successfully",
        data: user,
      });
    } catch (error: any) {
      return c.json(
        { success: false, message: error.message, data: null },
        400
      );
    }
  }

  static async delete(c: Context) {
    try {
      const id = c.req.param("id");

      if (!id) {
        return c.json(
          { success: false, message: "ID is required", data: null },
          400
        );
      }

      await UserService.delete(id);
      return c.json({
        success: true,
        message: "User deleted successfully",
        data: null,
      });
    } catch (error: any) {
      return c.json(
        { success: false, message: error.message, data: null },
        400
      );
    }
  }
}
