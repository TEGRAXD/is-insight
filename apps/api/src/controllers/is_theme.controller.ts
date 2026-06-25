import { Context } from "hono";
import { IsThemeService } from "../services/is_theme.service";

export class IsThemeController {
  static async getAll(c: Context) {
    const search = c.req.query("search");
    const sortBy = c.req.query("sortBy");
    const sortOrder = c.req.query("sortOrder") as "asc" | "desc" | undefined;

    const isThemes = await IsThemeService.getAll({
      search,
      sortBy,
      sortOrder,
    });

    return c.json({
      success: true,
      message: "IS Themes fetched successfully",
      data: isThemes,
    });
  }

  static async getById(c: Context) {
    const id = c.req.param("id");

    if (!id) {
      return c.json(
        { success: false, message: "ID is required", data: null },
        400
      );
    }

    const isTheme = await IsThemeService.getById(id);

    if (!isTheme) {
      return c.json(
        { success: false, message: "IS Theme not found", data: null },
        404
      );
    }

    return c.json({
      success: true,
      message: "IS Theme fetched successfully",
      data: isTheme,
    });
  }

  static async create(c: Context) {
    const body = await c.req.json();

    if (!body.name || !body.codeName || body.number === undefined) {
      return c.json(
        {
          success: false,
          message: "Name, codeName, and number are required",
          data: null,
        },
        400
      );
    }

    const newIsTheme = await IsThemeService.create({
      name: body.name,
      codeName: body.codeName,
      number: body.number,
      imageUrl: body.imageUrl || null,
      isActive: body.isActive !== undefined ? body.isActive : true,
    });

    return c.json(
      {
        success: true,
        message: "IS Theme created successfully",
        data: newIsTheme,
      },
      201
    );
  }

  static async update(c: Context) {
    const id = c.req.param("id");

    if (!id) {
      return c.json(
        { success: false, message: "ID is required", data: null },
        400
      );
    }

    const body = await c.req.json();

    const existingIsTheme = await IsThemeService.getById(id);
    if (!existingIsTheme) {
      return c.json(
        { success: false, message: "IS Theme not found", data: null },
        404
      );
    }

    const updatedIsTheme = await IsThemeService.update(id, body);

    return c.json({
      success: true,
      message: "IS Theme updated successfully",
      data: updatedIsTheme,
    });
  }

  static async delete(c: Context) {
    const id = c.req.param("id");

    if (!id) {
      return c.json(
        { success: false, message: "ID is required", data: null },
        400
      );
    }

    const existingIsTheme = await IsThemeService.getById(id);
    if (!existingIsTheme) {
      return c.json(
        { success: false, message: "IS Theme not found", data: null },
        404
      );
    }

    await IsThemeService.delete(id);

    return c.json({
      success: true,
      message: "IS Theme deleted successfully",
      data: null,
    });
  }
}
