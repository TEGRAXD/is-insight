import { db } from "../db/client";
import { operators } from "../db/schema/operator.schema";
import { eq, ilike, or, isNull, and } from "drizzle-orm";

export interface OperatorQueryParams {
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export class OperatorRepository {
  static async findAll(params: OperatorQueryParams = {}) {
    const { search, sortBy, sortOrder } = params;

    return await db.query.operators.findMany({
      where: search
        ? (operators, { or, ilike, and, isNull }) =>
            and(
              isNull(operators.deletedAt),
              or(
                ilike(operators.name, `%${search}%`),
                ilike(operators.codeName, `%${search}%`),
                ilike(operators.profession, `%${search}%`)
              )
            )
        : (operators, { isNull }) => isNull(operators.deletedAt),
      orderBy: (operators, { asc, desc }) => {
        if (!sortBy) return [];
        const orderFn = sortOrder === "desc" ? desc : asc;
        switch (sortBy) {
          case "name":
            return [orderFn(operators.name)];
          case "rarity":
            return [orderFn(operators.rarity)];
          case "profession":
            return [orderFn(operators.profession)];
          case "subProfession":
            return [orderFn(operators.subProfession)];
          default:
            return [];
        }
      },
    });
  }

  static async findById(id: string) {
    return await db.query.operators.findFirst({
      where: (operators, { eq, and, isNull }) =>
        and(eq(operators.id, id), isNull(operators.deletedAt)),
    });
  }

  static async create(data: typeof operators.$inferInsert) {
    const [created] = await db.insert(operators).values(data).returning();
    return created;
  }

  static async update(
    id: string,
    data: Partial<typeof operators.$inferInsert>
  ) {
    const [updated] = await db
      .update(operators)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(operators.id, id))
      .returning();
    return updated;
  }

  static async delete(id: string) {
    const [deleted] = await db
      .update(operators)
      .set({ deletedAt: new Date() })
      .where(eq(operators.id, id))
      .returning();
    return deleted;
  }

  static async insertMany(data: (typeof operators.$inferInsert)[]) {
    // onConflictDoNothing prevents errors if importing the same data twice
    return await db
      .insert(operators)
      .values(data)
      .onConflictDoNothing()
      .returning();
  }
}
