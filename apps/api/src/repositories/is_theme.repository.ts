import { db } from "../db/client";
import { isThemes } from "../db/schema/is_theme.schema";
import { eq, ilike, or, isNull, and } from "drizzle-orm";

export interface IsThemeQueryParams {
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export class IsThemeRepository {
  static async findAll(params: IsThemeQueryParams = {}) {
    const { search, sortBy, sortOrder } = params;

    return await db.query.isThemes.findMany({
      where: search
        ? (isThemes, { or, ilike, and, isNull }) =>
            and(
              isNull(isThemes.deletedAt),
              or(
                ilike(isThemes.name, `%${search}%`),
                ilike(isThemes.codeName, `%${search}%`)
              )
            )
        : (isThemes, { isNull }) => isNull(isThemes.deletedAt),
      orderBy: (isThemes, { asc, desc }) => {
        if (!sortBy) return [asc(isThemes.number)];

        const orderFunc = sortOrder === "desc" ? desc : asc;

        switch (sortBy) {
          case "name":
            return [orderFunc(isThemes.name)];
          case "codeName":
            return [orderFunc(isThemes.codeName)];
          case "number":
            return [orderFunc(isThemes.number)];
          default:
            return [asc(isThemes.number)];
        }
      },
    });
  }

  static async findById(id: string) {
    return await db.query.isThemes.findFirst({
      where: (isThemes, { eq, and, isNull }) =>
        and(eq(isThemes.id, id), isNull(isThemes.deletedAt)),
    });
  }

  static async create(data: typeof isThemes.$inferInsert) {
    const [created] = await db.insert(isThemes).values(data).returning();
    return created;
  }

  static async update(id: string, data: Partial<typeof isThemes.$inferInsert>) {
    const [updated] = await db
      .update(isThemes)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(isThemes.id, id))
      .returning();
    return updated;
  }

  static async delete(id: string) {
    const [deleted] = await db
      .update(isThemes)
      .set({ deletedAt: new Date() })
      .where(eq(isThemes.id, id))
      .returning();
    return deleted;
  }
}
