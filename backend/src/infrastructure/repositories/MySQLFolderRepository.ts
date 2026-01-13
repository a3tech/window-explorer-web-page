import { eq, isNull, like } from "drizzle-orm";
import { FolderRepository } from "../../domain/repositories/FolderRepository";
import { Folder } from "../../domain/entities/Folder";
import { db } from "../database/drizzle";
import { folders } from "../database/schema/folder";

export class MySQLFolderRepository implements FolderRepository {

  async findByParentId(parentId: number | null): Promise<Folder[]> {
    const rows = parentId === null
      ? await db
          .select()
          .from(folders)
          .where(isNull(folders.parentId))
      : await db
          .select()
          .from(folders)
          .where(eq(folders.parentId, parentId));

    return rows.map(
      (r) => new Folder(r.id, r.name, r.parentId ?? null)
    );
  }

  async search(keyword: string): Promise<Folder[]> {
    const rows = await db
      .select()
      .from(folders)
      .where(like(folders.name, `${keyword}%`))
      .limit(50);

    return rows.map(
      (r) => new Folder(r.id, r.name, r.parentId ?? null)
    );
  }

  async create(name: string, parentId: number | null): Promise<Folder> {
    const result = await db
      .insert(folders)
      .values({
        name,
        parentId,
      });

    // MySQL returns insertId
    const id = Number(result.insertId);

    return new Folder(id, name, parentId);
  }

  async rename(id: number, name: string): Promise<void> {
    await db
      .update(folders)
      .set({ name })
      .where(eq(folders.id, id));
  }

  async delete(id: number): Promise<void> {
    await db
      .delete(folders)
      .where(eq(folders.id, id));
  }
}
