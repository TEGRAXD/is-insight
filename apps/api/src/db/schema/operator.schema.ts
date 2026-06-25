import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const operators = pgTable("operators", {
  id: uuid("id").defaultRandom().primaryKey(),

  codeName: varchar("code_name", {
    length: 128,
  })
    .notNull()
    .unique(),

  name: varchar("name", {
    length: 255,
  }).notNull(),

  rarity: integer("rarity"),

  profession: varchar("profession", {
    length: 64,
  }),

  subProfession: varchar("sub_profession", {
    length: 64,
  }),

  isCNOnly: boolean("is_cn_only").default(false).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at").defaultNow().notNull(),

  deletedAt: timestamp("deleted_at"),
});
