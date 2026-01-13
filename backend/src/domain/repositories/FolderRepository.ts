import { Folder } from "../entities/Folder";

export interface FolderRepository {
  findByParentId(parentId: number | null): Promise<Folder[]>;
  search(keyword: string): Promise<Folder[]>;

  create(name: string, parentId: number | null): Promise<Folder>;
  rename(id: number, name: string): Promise<void>;
  delete(id: number): Promise<void>;
}