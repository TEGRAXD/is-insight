import { Context } from "hono";
import { OperatorService } from "@/services/operator.service";

export class OperatorController {
  static async getAll(c: Context) {
    const search = c.req.query("search");
    const sortBy = c.req.query("sortBy");
    const sortOrder = c.req.query("sortOrder") as "asc" | "desc" | undefined;

    const operators = await OperatorService.getAll({
      search,
      sortBy,
      sortOrder,
    });

    return c.json({
      success: true,
      message: "Operators fetched successfully",
      data: operators,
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

    const operator = await OperatorService.getById(id);

    if (!operator) {
      return c.json(
        { success: false, message: "Operator not found", data: null },
        404
      );
    }

    return c.json({
      success: true,
      message: "Operator fetched successfully",
      data: operator,
    });
  }

  static async create(c: Context) {
    const body = await c.req.json();

    if (!body.name || !body.profession) {
      return c.json(
        {
          success: false,
          message: "Name and profession are required",
          data: null,
        },
        400
      );
    }

    const newOperator = await OperatorService.create({
      name: body.name,
      codeName:
        body.codeName || `char_${Math.random().toString(36).substring(7)}`,
      rarity: body.rarity || 1,
      profession: body.profession,
      subProfession: body.subProfession || "unknown",
      isCNOnly: false,
    });

    return c.json(
      {
        success: true,
        message: "Operator created successfully",
        data: newOperator,
      },
      201
    );
  }

  static async update(c: Context) {
    const id = c.req.param("id");
    const body = await c.req.json();

    if (!id) {
      return c.json(
        { success: false, message: "ID is required", data: null },
        400
      );
    }

    const updatedOperator = await OperatorService.update(id, {
      name: body.name,
      rarity: body.rarity,
      profession: body.profession,
      subProfession: body.subProfession,
    });

    if (!updatedOperator) {
      return c.json(
        { success: false, message: "Operator not found", data: null },
        404
      );
    }

    return c.json({
      success: true,
      message: "Operator updated successfully",
      data: updatedOperator,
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

    const deletedOperator = await OperatorService.delete(id);

    if (!deletedOperator) {
      return c.json(
        { success: false, message: "Operator not found", data: null },
        404
      );
    }

    return c.json({
      success: true,
      message: "Operator deleted successfully",
      data: deletedOperator,
    });
  }

  static async importOperators(c: Context) {
    const body = await c.req.parseBody();

    const file = body.file;

    if (!(file instanceof File)) {
      return c.json(
        {
          success: false,
          message: "File is required",
          data: null,
        },
        400
      );
    }

    const text = await file.text();

    const json = JSON.parse(text);

    // Process the import via the dedicated service
    const result = await OperatorService.importOperators(json);

    return c.json({
      success: true,
      message: "Import operators successful",
      data: {
        count: Object.keys(json).length,
        char_count: Object.keys(json).filter((key) => key.startsWith("char_"))
          .length,
        char_inserted: result.inserted,
      },
    });
  }
}
