import {
  boolean,
  integer,
  pgTable,
  text,
  timestamp,
  uuid,
  varchar,
} from "drizzle-orm/pg-core";

export const isThemes = pgTable("is_themes", {
  id: uuid("id").defaultRandom().primaryKey(),

  codeName: varchar("code_name", {
    length: 128,
  })
    .notNull()
    .unique(),

  name: varchar("name", {
    length: 255,
  }).notNull(),

  number: integer("number").notNull(),

  imageUrl: text("image_url"),

  isActive: boolean("is_active").default(true).notNull(),

  createdAt: timestamp("created_at").defaultNow().notNull(),

  updatedAt: timestamp("updated_at").defaultNow().notNull(),

  deletedAt: timestamp("deleted_at"),
});
