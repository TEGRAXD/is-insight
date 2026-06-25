import { db } from "../db/client";
import { users } from "../db/schema/user.schema";
import { eq, isNull, and } from "drizzle-orm";

export class UserRepository {
  static async findAll() {
    return await db.query.users.findMany({
      where: (users, { isNull }) => isNull(users.deletedAt),
      with: {
        role: true,
      },
    });
  }

  static async findById(id: string) {
    return await db.query.users.findFirst({
      where: (users, { eq, and, isNull }) =>
        and(eq(users.id, id), isNull(users.deletedAt)),
      with: {
        role: true,
      },
    });
  }

  static async create(data: typeof users.$inferInsert) {
    const [created] = await db.insert(users).values(data).returning();
    return created;
  }

  static async update(id: string, data: Partial<typeof users.$inferInsert>) {
    const [updated] = await db
      .update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return updated;
  }

  static async delete(id: string) {
    const [deleted] = await db
      .update(users)
      .set({ deletedAt: new Date() })
      .where(eq(users.id, id))
      .returning();
    return deleted;
  }
}
