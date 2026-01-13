import {
  mysqlTable,
  bigint,
  varchar,
  timestamp,
  index,
  foreignKey,
} from "drizzle-orm/mysql-core";
import { sql } from "drizzle-orm";

export const folders = mysqlTable(
  "folders",
  {
    id: bigint("id", { mode: "number" })
      .primaryKey()
      .autoincrement(),

    name: varchar("name", { length: 255 }).notNull(),

    parentId: bigint("parent_id", { mode: "number" }),

    // MySQL 5 compatible
    createdAt: timestamp("created_at")
      .default(sql`CURRENT_TIMESTAMP`),
  },
  (t) => ({
    parentIdx: index("idx_parent_id").on(t.parentId),
    nameIdx: index("idx_folder_name").on(t.name)
  })
);