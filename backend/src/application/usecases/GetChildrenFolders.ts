import { FolderRepository } from "../../domain/repositories/FolderRepository";

export class GetChildrenFolders {
  constructor(private readonly repo: FolderRepository) {}

  async execute(parentId: number | null) {
    return this.repo.findByParentId(parentId);
  }
}
