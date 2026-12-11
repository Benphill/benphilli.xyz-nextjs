import { pgTable, serial, text, timestamp, integer, date } from "drizzle-orm/pg-core";

export const posts = pgTable("posts", {
  id: serial("id").primaryKey(),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  likes: integer("likes"),
});

export const guestbookTable = pgTable("guestbook", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  text: text("text").notNull(),
  timesigned: date("timesigned").notNull().defaultNow()
});

export type Post = typeof posts.$inferSelect;
export type NewPost = typeof posts.$inferInsert;

export type SelectSign = typeof guestbookTable.$inferSelect;
export type NewSign = typeof guestbookTable.$inferInsert;