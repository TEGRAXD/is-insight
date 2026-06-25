import { Context } from "hono";
import { RoleService } from "../services/role.service";

export class RoleController {
  static async getAll(c: Context) {
    try {
      const roles = await RoleService.getAll();
      return c.json({
        success: true,
        message: "Roles fetched successfully",
        data: roles,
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

      const role = await RoleService.getById(id);
      return c.json({
        success: true,
        message: "Role fetched successfully",
        data: role,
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
      const role = await RoleService.create(body);
      return c.json(
        {
          success: true,
          message: "Role created successfully",
          data: role,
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
      const role = await RoleService.update(id, body);
      return c.json({
        success: true,
        message: "Role updated successfully",
        data: role,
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

      await RoleService.delete(id);
      return c.json({
        success: true,
        message: "Role deleted successfully",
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
