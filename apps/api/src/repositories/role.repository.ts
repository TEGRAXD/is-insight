import { db } from "../db/client";
import { roles } from "../db/schema/role.schema";
import { eq, isNull, and } from "drizzle-orm";

export class RoleRepository {
  static async findAll() {
    return await db.query.roles.findMany({
      where: (roles, { isNull }) => isNull(roles.deletedAt),
    });
  }

  static async findById(id: string) {
    return await db.query.roles.findFirst({
      where: (roles, { eq, and, isNull }) =>
        and(eq(roles.id, id), isNull(roles.deletedAt)),
    });
  }

  static async create(data: typeof roles.$inferInsert) {
    const [created] = await db.insert(roles).values(data).returning();
    return created;
  }

  static async update(id: string, data: Partial<typeof roles.$inferInsert>) {
    const [updated] = await db
      .update(roles)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(roles.id, id))
      .returning();
    return updated;
  }

  static async delete(id: string) {
    const [deleted] = await db
      .update(roles)
      .set({ deletedAt: new Date() })
      .where(eq(roles.id, id))
      .returning();
    return deleted;
  }
}
